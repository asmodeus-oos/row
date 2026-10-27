import { Client } from 'pg';
import { RAWIYA_CATEGORIES, RAWIYA_BRANCHES, RAWIYA_MENU_ITEMS } from '../src/data/rawiyaMenu';

const connectionString = 'postgres://postgres.aobqxnqiyosbqnbojqkv:oGaQP9CsH9krA2QD@aws-1-us-east-1.pooler.supabase.com:5432/postgres';

async function seed() {
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  await client.connect();
  console.log('Connected to Supabase for seeding...');

  try {
    // 1. Seed Categories
    console.log(`Seeding ${RAWIYA_CATEGORIES.length} categories...`);
    for (let i = 0; i < RAWIYA_CATEGORIES.length; i++) {
      const cat = RAWIYA_CATEGORIES[i];
      await client.query(`
        INSERT INTO public.rawiya_categories (id, name, icon, display_order)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          icon = EXCLUDED.icon,
          display_order = EXCLUDED.display_order;
      `, [cat.id, JSON.stringify(cat.name), cat.icon, i]);
    }

    // 2. Seed Branches
    console.log(`Seeding ${RAWIYA_BRANCHES.length} branches...`);
    for (const b of RAWIYA_BRANCHES) {
      await client.query(`
        INSERT INTO public.rawiya_branches (id, name, short_name, city, district, address, phone, is_open, opening_hours, features)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          short_name = EXCLUDED.short_name,
          city = EXCLUDED.city,
          district = EXCLUDED.district,
          address = EXCLUDED.address,
          phone = EXCLUDED.phone,
          is_open = EXCLUDED.is_open,
          opening_hours = EXCLUDED.opening_hours,
          features = EXCLUDED.features;
      `, [
        b.id,
        JSON.stringify(b.name),
        JSON.stringify(b.shortName || b.name),
        JSON.stringify(b.city),
        JSON.stringify(b.district),
        JSON.stringify(b.address),
        b.phone,
        b.isOpen,
        b.openingHours,
        JSON.stringify(b.features)
      ]);
    }

    // 3. Seed Menu Items
    console.log(`Seeding ${RAWIYA_MENU_ITEMS.length} royal menu items...`);
    for (const item of RAWIYA_MENU_ITEMS) {
      await client.query(`
        INSERT INTO public.rawiya_menu_items (
          id, slug, name, description, story, chef_notes, pairing_recommendation,
          origin, heritage_era, price, category, image, calories, nutrition,
          prep_time_minutes, dietary, allergens, station, is_available, is_chef_pick,
          rating, review_count, modifiers
        )
        VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8, $9, $10, $11, $12, $13, $14,
          $15, $16, $17, $18, $19, $20,
          $21, $22, $23
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          name = EXCLUDED.name,
          description = EXCLUDED.description,
          story = EXCLUDED.story,
          chef_notes = EXCLUDED.chef_notes,
          pairing_recommendation = EXCLUDED.pairing_recommendation,
          origin = EXCLUDED.origin,
          heritage_era = EXCLUDED.heritage_era,
          price = EXCLUDED.price,
          category = EXCLUDED.category,
          image = EXCLUDED.image,
          calories = EXCLUDED.calories,
          nutrition = EXCLUDED.nutrition,
          prep_time_minutes = EXCLUDED.prep_time_minutes,
          dietary = EXCLUDED.dietary,
          allergens = EXCLUDED.allergens,
          station = EXCLUDED.station,
          is_available = EXCLUDED.is_available,
          is_chef_pick = EXCLUDED.is_chef_pick,
          rating = EXCLUDED.rating,
          review_count = EXCLUDED.review_count,
          modifiers = EXCLUDED.modifiers;
      `, [
        item.id,
        item.slug,
        JSON.stringify(item.name),
        JSON.stringify(item.description),
        JSON.stringify(item.story),
        JSON.stringify(item.chefNotes || item.chefNote || {}),
        JSON.stringify(item.pairingRecommendation || {}),
        JSON.stringify(item.origin || {}),
        JSON.stringify(item.heritageEra || 'Royal Mamluk & Khedivial'),
        item.price,
        item.category,
        item.image,
        item.calories || 0,
        JSON.stringify(item.nutrition || {}),
        item.prepTimeMinutes || 20,
        item.dietary || [],
        item.allergens || [],
        item.station || 'grill',
        item.isAvailable ?? true,
        item.isChefPick || item.isChefChoice || false,
        item.rating || 4.9,
        item.reviewCount || 100,
        JSON.stringify(item.modifiers || item.modifierGroups || [])
      ]);
    }

    console.log('Seeding completed successfully!');
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await client.end();
  }
}

seed();
