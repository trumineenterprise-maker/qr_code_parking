import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase securely for backend use
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

export async function POST(request) {
    try {
        // 1. Get the car ID that the frontend sent us
        const body = await request.json();
        const { carId } = body;

        if (!carId) {
            return NextResponse.json({ error: 'Car ID is required' }, { status: 400 });
        }

        // 2. Look up the vehicle and the owner's Telegram Chat ID in Supabase
        // This grabs the car's plate AND the linked user's telegram ID at the same time
        const { data: vehicle, error: vehicleError } = await supabase
            .from('vehicles')
            .select(`
    license_plate,
    user_id,
    users!vehicles_user_id_fkey (
      telegram_chat_id
    )
  `)
            .eq('id', carId)
            .single();

        if (vehicleError || !vehicle) {
            return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
        }

        // Extract the nested data
        const telegramChatId = vehicle.users?.telegram_chat_id;
        const licensePlate = vehicle.license_plate;

        if (!telegramChatId) {
            return NextResponse.json(
                { error: 'Owner has not linked their Telegram account yet.' },
                { status: 400 }
            );
        }

        // 3. Format and send the message via Telegram's official API
        const message = `🚨 Alert: Someone is at your vehicle (${licensePlate}) and needs you to move it!`;

        const telegramResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: telegramChatId,
                text: message,
            }),
        });

        if (!telegramResponse.ok) {
      // 👇 This grabs the exact error message directly from Telegram
      const errorText = await telegramResponse.text(); 
      console.error('🚨 TELEGRAM REJECTED IT. REASON:', errorText);
      throw new Error('Failed to send Telegram message');
    }

        // 4. Log the successful notification in your database history
        await supabase.from('notifications').insert([
            { vehicle_id: carId, status: 'sent' }
        ]);

        // 5. Tell the frontend everything worked perfectly
        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('Notify Route Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}