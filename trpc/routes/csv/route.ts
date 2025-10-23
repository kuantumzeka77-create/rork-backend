import { publicProcedure } from "../../create-context";

interface CSVRow {
  name: string;
  description: string;
  description_en?: string;
  description_fr?: string;
  description_ar?: string;
  description_es?: string;
  description_de?: string;
  description_tr?: string;
  icon: string;
  url: string;
  category: string;
}

export default publicProcedure.query(async () => {
  const csvUrl = process.env.AI_TOOLS_CSV;
  
  console.log('🔍 CSV URL:', csvUrl);
  
  if (!csvUrl) {
    throw new Error("AI_TOOLS_CSV environment variable is not set");
  }

  console.log('📡 Fetching CSV from:', csvUrl);
  const response = await fetch(csvUrl);
  
  console.log('📊 Response status:', response.status, response.statusText);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch CSV: ${response.statusText}`);
  }

  const csvText = await response.text();
  
  console.log('📄 CSV Text length:', csvText.length);
  console.log('📄 First 500 chars:', csvText.substring(0, 500));
  
  const lines = csvText.trim().split('\n');
  console.log('📋 Total lines:', lines.length);
  console.log('📋 First 3 lines:', lines.slice(0, 3));
  
  const rows: CSVRow[] = [];
  
  const categoryMap: { [key: string]: string } = {
    'görsel': 'image',
    'visual': 'image',
    'image': 'image',
    'video': 'video',
    'ses': 'voice',
    'voice': 'voice',
    'audio': 'voice',
    'slayt': 'slide',
    'slide': 'slide',
    'presentation': 'slide',
    'sohbet': 'chat',
    'chat': 'chat',
    'kod': 'code',
    'code': 'code',
    'eğitim': 'education',
    'education': 'education',
    'tasarım': 'design',
    'design': 'design',
    'metin': 'text',
    'text': 'text',
    'müzik': 'music',
    'music': 'music',
    'araştırma': 'research',
    'research': 'research',
    'iş': 'business',
    'business': 'business',
  };
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    
    const parts = line.split(',').map(part => part.trim());
    
    if (i <= 3) {
      console.log(`🔍 Line ${i} parts:`, parts);
    }
    
    if (parts.length >= 4) {
      const categoryRaw = parts[1]?.toLowerCase() || 'image';
      const category = categoryMap[categoryRaw] || 'image';
      
      const row = {
        name: parts[0],
        description: parts[2],
        description_en: parts[3] || parts[2],
        description_fr: parts[4] || parts[2],
        description_ar: parts[5] || parts[2],
        description_es: parts[6] || parts[2],
        description_de: parts[7] || parts[2],
        description_tr: parts[2],
        icon: parts[0].substring(0, 2).toUpperCase(),
        url: parts[8] || parts[3],
        category: category,
      };
      
      if (i <= 3) {
        console.log(`✅ Parsed row ${i}:`, row);
      }
      
      rows.push(row);
    } else {
      console.log(`⚠️ Line ${i} skipped (not enough parts):`, parts.length, parts);
    }
  }
  
  console.log('✅ Total rows parsed:', rows.length);
  console.log('📊 Category distribution:', rows.reduce((acc, row) => {
    acc[row.category] = (acc[row.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>));
  
  return {
    rows,
  };
});
