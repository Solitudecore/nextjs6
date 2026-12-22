# SpaceTrack

Next.js App Router, TypeScript və Tailwind CSS ilə kosmik missiya kataloqu. Missiyalar, profillər və sensor göstəriciləri simulyasiyadır. API açarı tələb olunmur. Node.js 24 ilə yoxlanılıb.

## SQLite

Node.js 24 istifadə edin. Layihə Node.js-in daxili node:sqlite modulundan istifadə edir. npm run dev, npm run build və npm run start əmrləri avtomatik olaraq npm run db:setup işlədir.

database/setup.mjs ilk açılışda database/spacetrack.sqlite faylında missions, astronauts, satellites və mission_crew cədvəllərini yaradır. Başlanğıc məlumatları database/seed.json faylından bir dəfə köçürülür. Sonrakı açılışlarda bazadakı dəyişikliklər saxlanılır. lib/database.ts məlumatları SQL sorğuları ilə oxuyur. Telemetriya ayrıca simulyasiya olunur.

## Quraşdırma

Layihə qovluğunda terminal açın.

```sh
npm ci
npm run dev
```

http://localhost:3000 ünvanına keçin. Production rejimini yoxlamaq üçün dev serveri Ctrl+C ilə dayandırın.

```sh
npm run lint
npm run build
npm run start
```

## Qısa demo

Ekran görüntüləri üçün demo.html faylını brauzerdə açın. Canlı sınaq üçün aşağıdakı addımları izləyin.

1. Ana səhifəni yeniləyin. PPR statik başlığı və statistik göstəriciləri dərhal verir. app/page.tsx daxilində dörd Suspense sərhədi var. lib/streaming-data.ts daxilində connection() sorğunu gözləyir. Təxminən 2, 3, 4 və 6 saniyədə missiyalar, astronavtlar, peyklər və telemetriya müstəqil gəlir. TelemetryClient Promise nəticəsini use() ilə oxuyur.
2. /dashboard səhifəsində kartların açılmasını gözləyin. Telemetry keçidinə klikləyin. Next.js yalnız uyğun @statistics alt səhifəsini dəyişir. @crew və @missions öz aktiv vəziyyətini saxlayır.
3. /dashboard/telemetry ünvanında F5 basın. Əvvəlki vəziyyət artıq məlum deyil. İki uyğunlaşmayan slot default.tsx göstərir. Overview ilə geri qayıdın.
4. Simulate mission error düyməsini basın. ErrorDemo render zamanı xəta yaradır. Yalnız @missions/error.tsx açılır. Try again komponenti yenidən yaradır.
5. /missions səhifəsində Ares axtarın, axtarışı silin, Active seçin və Oldest ilə sıralayın. View Details ilə missiyaya keçin. Ekipaj, yeniliklər və oxşar missiyalar ayrı yüklənir. /missions/999 üçün Mission not found görünür.
6. /missions səhifəsində keş vaxtına baxın. Refresh catalog server action vasitəsilə updateTag("missions") çağırır və vaxt dəyişir. Kataloq hours, profillər days keş profilindən istifadə edir. Telemetriya hər yeni səhifə sorğusunda yenidən hesablanır.

## Kod nümunələri

- https://github.com/Elvin1999/streaming-lab
- https://github.com/Elvin1999/myapproute

