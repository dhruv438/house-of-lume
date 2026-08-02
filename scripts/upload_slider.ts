import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase env vars');
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function uploadImages() {
  console.log('Connecting to Supabase...');
  
  // Try to create bucket
  const { data: bucket, error: bucketError } = await supabase.storage.createBucket('slider', { public: true });
  if (bucketError && !bucketError.message.includes('already exists')) {
    console.log('Bucket check:', bucketError.message);
  } else {
    console.log('Bucket "slider" is ready.');
  }

  const sliderDir = path.join(process.cwd(), 'public', 'slider');
  const files = ['1.png', '2.png', '3.png', '4.png'];
  const urls: string[] = [];

  for (const file of files) {
    const filePath = path.join(sliderDir, file);
    if (!fs.existsSync(filePath)) {
      console.log(`File not found: ${filePath}`);
      continue;
    }
    const fileBuffer = fs.readFileSync(filePath);
    
    console.log(`Uploading ${file}...`);
    const { data, error } = await supabase.storage
      .from('slider')
      .upload(`auth/${file}`, fileBuffer, {
        upsert: true,
        contentType: 'image/png'
      });

    if (error) {
      console.error(`Error uploading ${file}:`, error);
    } else {
      const { data: { publicUrl } } = supabase.storage.from('slider').getPublicUrl(`auth/${file}`);
      console.log(`Success: ${publicUrl}`);
      urls.push(publicUrl);
    }
  }
  
  console.log('\n--- UPLOAD COMPLETE ---');
  console.log(JSON.stringify(urls, null, 2));
}

uploadImages().catch(console.error);
