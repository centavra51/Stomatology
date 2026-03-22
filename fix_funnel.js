const fs = require('fs');
const filepath = 'c:\\Users\\Александр\\Desktop\\ПРЕМИУМ ЛЕНДИНГ СТОМАТОЛОГИЯ\\index.html';
let content = fs.readFileSync(filepath, 'utf8');

const processSection = `
    <!-- 5. Process -->
    <section class="section">
        <div class="container">
            <h2 class="section-title text-center text-xl font-bold mb-8 reveal">ЯК ПРОХОДИТЬ ЛІКУВАННЯ</h2>
            <div class="grid md:grid-cols-3 gap-8">
                <div class="card p-8 reveal">
                    <h3 class="text-4xl font-bold mb-4" style="color:var(--color-gray-300);">01</h3>
                    <h4 class="font-bold text-xl mb-3">Консультація та діагностика</h4>
                    <p class="text-sm text-gray-500 line-height-relaxed">Детальний огляд ротової порожнини, 3D-знімок (КТ) та складання індивідуального плану лікування.</p>
                </div>
                <div class="card p-8 reveal reveal-delay-1">
                    <h3 class="text-4xl font-bold mb-4" style="color:var(--color-gray-300);">02</h3>
                    <h4 class="font-bold text-xl mb-3">Процес лікування</h4>
                    <p class="text-sm text-gray-500 line-height-relaxed">Безболісні процедури з використанням європейського обладнання та сучасних протоколів лікування.</p>
                </div>
                <div class="card p-8 reveal reveal-delay-2">
                    <h3 class="text-4xl font-bold mb-4" style="color:var(--color-gray-300);">03</h3>
                    <h4 class="font-bold text-xl mb-3">Ідеальний результат</h4>
                    <p class="text-sm text-gray-500 line-height-relaxed">Ви отримуєте здорову, естетичну посмішку з довгостроковою гарантією на всі виконані роботи.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. Perfect Result -->
    <section class="section pt-0">
        <div class="container grid md:grid-cols-2 gap-12 items-center">
            <div class="reveal">
                <h2 class="text-3xl font-bold mb-6">ВРАЖАЮЧИЙ РЕЗУЛЬТАТ</h2>
                <p class="text-gray-500 mb-6 line-height-relaxed" style="line-height:1.6;">Ми створюємо не просто красиві вініри або імпланти, ми повертаємо вам впевненість у собі. Кожна посмішка проектується індивідуально з урахуванням рис обличчя та ваших побажань.</p>
                <div class="flex items-center mb-4" style="display:flex; align-items:center; gap:12px;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    <span class="font-bold">Природна естетика</span>
                </div>
                <div class="flex items-center" style="display:flex; align-items:center; gap:12px;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    <span class="font-bold">Біосумісні матеріали</span>
                </div>
            </div>
            <div class="reveal">
                <img src="assets/clinic_patient_smile.png" alt="Perfect Smile" style="width:100%; height:400px; object-fit:cover; border-radius:var(--radius-2xl);">
            </div>
        </div>
    </section>

    <!-- 7. Technology -->
    <section class="section bg-gray-50" style="background-color: var(--color-gray-100);">
        <div class="container grid md:grid-cols-2 gap-12 items-center">
            <div class="reveal">
                <img src="assets/clinic_tech.png" alt="Dental Technology" style="width:100%; height:400px; object-fit:cover; border-radius:var(--radius-2xl);">
            </div>
            <div class="reveal">
                <h2 class="text-3xl font-bold mb-6">ПЕРЕДОВІ ТЕХНОЛОГІЇ</h2>
                <p class="text-gray-500 mb-6 line-height-relaxed" style="line-height:1.6;">Aurora Dental оснащена найсучаснішим європейським обладнанням. Це дозволяє нам лікувати складні випадки з ювелірною точністю.</p>
                <div class="grid md:grid-cols-2 gap-6" style="display:grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <div>
                        <h4 class="font-bold mb-2">Мікроскопи Leica</h4>
                        <p class="text-sm text-gray-500">Лікування під збільшенням для збереження здорових тканин.</p>
                    </div>
                    <div>
                        <h4 class="font-bold mb-2">3D-Сканування</h4>
                        <p class="text-sm text-gray-500">Цифрові відбитки замість неприємної зліпочної маси.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
`;

const afterPricing = `
    <!-- 10. Reviews -->
    <section class="section bg-gray-50" style="background-color: var(--color-gray-100);">
        <div class="container">
            <h2 class="section-title text-center text-xl font-bold mb-8 reveal">ВІДГУКИ ПАЦІЄНТІВ</h2>
            <div class="grid md:grid-cols-3 gap-8">
                <div class="card p-8 reveal">
                    <div style="color:#F59E0B; margin-bottom:1rem; font-size:1.2rem;">★★★★★</div>
                    <p class="text-gray-500 mb-4" style="font-style:italic;">"Дуже задоволена імплантацією. Лікар зробив все швидко і безболісно. Клініка виглядає дуже сучасно, сервіс на висоті!"</p>
                    <h4 class="font-bold">- Олена В.</h4>
                </div>
                <div class="card p-8 reveal reveal-delay-1">
                    <div style="color:#F59E0B; margin-bottom:1rem; font-size:1.2rem;">★★★★★</div>
                    <p class="text-gray-500 mb-4" style="font-style:italic;">"Вперше лікування зубів було таким комфортним. Художня реставрація передніх зубів виглядає просто ідеально."</p>
                    <h4 class="font-bold">- Владислав К.</h4>
                </div>
                <div class="card p-8 reveal reveal-delay-2">
                    <div style="color:#F59E0B; margin-bottom:1rem; font-size:1.2rem;">★★★★★</div>
                    <p class="text-gray-500 mb-4" style="font-style:italic;">"Професійний підхід відчувається з перших хвилин. Лікував канали під мікроскопом, все пройшло чудово."</p>
                    <h4 class="font-bold">- Дмитро М.</h4>
                </div>
            </div>
        </div>
    </section>

    <!-- 11. FAQ -->
    <section class="section">
        <div class="container" style="max-width: 800px; margin: 0 auto;">
            <h2 class="section-title text-center text-xl font-bold mb-8 reveal">ПОШИРЕНІ ЗАПИТАННЯ</h2>
            <div style="display:flex; flex-direction:column; gap:16px;">
                <div class="card p-6 reveal">
                    <h3 class="font-bold text-lg mb-2">Чи боляче ставити імплант?</h3>
                    <p class="text-gray-500 text-sm line-height-relaxed">Ні, процедура проходить під надійним місцевим знеболенням і займає близько 30-40 хвилин. Ви не відчуєте жодного дискомфорту.</p>
                </div>
                <div class="card p-6 reveal reveal-delay-1">
                    <h3 class="font-bold text-lg mb-2">Як часто потрібно робити професійну гігієну?</h3>
                    <p class="text-gray-500 text-sm line-height-relaxed">Ми рекомендуємо проходити процедуру професійної чистки раз на 6 місяців. Це найкраща профілактика карієсу та захворювань ясен.</p>
                </div>
                <div class="card p-6 reveal reveal-delay-2">
                    <h3 class="font-bold text-lg mb-2">Яку гарантію ви надаєте?</h3>
                    <p class="text-gray-500 text-sm line-height-relaxed">На всі імпланти діє пожиттєва гарантія від виробника. На художню реставрацію, коронки та пломби ми даємо офіційну клінічну гарантію від 2 років.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 12. Guarantee/Final CTA -->
    <section class="section text-center" style="background-color: var(--color-black); color: var(--color-white);">
        <div class="container reveal" style="max-width: 800px; margin: 0 auto;">
            <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 1.5rem auto;"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
            <h2 class="text-3xl font-bold mb-6">БЕЗУМОВНА ГАРАНТІЯ ЯКОСТІ</h2>
            <p class="text-gray-300 text-lg mb-8 line-height-relaxed" style="line-height:1.6;">Ми несемо відповідальність за кожен етап лікування. Ваша здорова посмішка — наша головна ціль. Запишіться на прийом вже сегодня та переконайтесь у європейському рівні нашої клініки.</p>
            <a href="contacts.html" class="btn btn-primary" style="background-color:var(--color-white); color:var(--color-black); font-size:1.1rem; padding: 1rem 2rem; border-color:var(--color-white);">Записатись на прийом</a>
        </div>
    </section>
`;

if (!content.includes('ЯК ПРОХОДИТЬ ЛІКУВАННЯ')) {
    // Inject Process/Tech before Doctors section
    // Find the comment <!-- Doctors Preview --> or <h2 class="section-title reveal" data-i18n="doctors.title">НАШІ ЛІКАРІ</h2>
    content = content.replace('<!-- Doctors Preview -->', processSection + '\n    <!-- Doctors Preview -->');
    
    // Inject Reviews/FAQ/Guarantee right after the Pricing section ends. Which is right before <!-- Footer --> or </main> ?
    // In index.html, there is no </main>. The main elements are directly inside <body>.
    // Let's inject it before <footer class="footer mt-auto">
    content = content.replace(/<footer class="footer/g, afterPricing + '\n    <footer class="footer');
    
    fs.writeFileSync(filepath, content);
}
