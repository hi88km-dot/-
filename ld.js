// قائمة المحافظات
const governorates = [
    'أمانة العاصمة', 'صنعاء', 'عدن', 'تعز', 'الحديدة', 'إب',
    'ذمار', 'عمران', 'صعدة', 'المحويت', 'حجة', 'الجوف',
    'مأرب', 'البيضاء', 'الضالع', 'لحج', 'أبين', 'شبوة',
    'حضرموت', 'المهرة', 'سقطرى', 'ريمة'
];

let currentGovernorate = '';
let currentRole = '';
let drugCounter = 1;

// التنقل بين الشاشات
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    if (screenId === 'buyerScreen') {
        document.body.classList.add('buyer-mode');
    } else {
        document.body.classList.remove('buyer-mode');
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// عرض المحافظات
function displayGovernorates(govs, type) {
    const grid = document.getElementById(type + 'Grid');
    const noResults = document.getElementById(type + 'NoResults');
    
    grid.innerHTML = '';
    
    if (govs.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    govs.forEach(gov => {
        const btn = document.createElement('button');
        btn.className = 'gov-btn';
        btn.textContent = gov;
        btn.onclick = () => selectGovernorate(gov, type);
        grid.appendChild(btn);
    });
}

// البحث
function searchGovernorate(type) {
    const searchTerm = document.getElementById(type + 'Search').value.trim().toLowerCase();
    
    if (searchTerm === '') {
        displayGovernorates(governorates, type);
        return;
    }
    
    const filtered = governorates.filter(gov => 
        gov.toLowerCase().includes(searchTerm)
    );
    
    displayGovernorates(filtered, type);
}

// اختيار محافظة
function selectGovernorate(gov, type) {
    currentGovernorate = gov;
    currentRole = type;
    
    document.getElementById('selectedGovernorate').textContent = `المحافظة: ${gov}`;
    showScreen('addProductScreen');
}

// رجوع
function goBackToGovernorates() {
    if (currentRole === 'seller') {
        showScreen('sellerScreen');
    } else {
        showScreen('buyerScreen');
    }
}

// ========== إضافة دواء جديد (نفس الحقول) ==========
function addNewDrug() {
    drugCounter++;
    const container = document.getElementById('dynamicDrugs');
    
    const groupDiv = document.createElement('div');
    groupDiv.className = 'drug-group';
    groupDiv.id = `drugGroup_${drugCounter}`;
    
    groupDiv.innerHTML = `
        <div class="group-header">
            <span class="group-number">💊 الدواء رقم ${drugCounter}</span>
            <button type="button" class="remove-drug-btn" onclick="removeDrug(${drugCounter})" title="حذف هذا الدواء">×</button>
        </div>

        <div class="form-group">
            <label>💊 اسم الدواء</label>
            <input type="text" name="drugName_${drugCounter}" placeholder="مثال: باراسيتامول 500mg" required>
        </div>

        <div class="form-group">
            <label>💰 السعر (ريال)</label>
            <input type="number" name="drugPrice_${drugCounter}" placeholder="مثال: 1500" min="0" step="0.01" required>
        </div>

        <div class="form-group">
            <label>🏥 اسم الصيدلية</label>
            <input type="text" name="pharmacyName_${drugCounter}" placeholder="مثال: صيدلية الشفاء" required>
        </div>

        <div class="form-group">
            <label>📝 الوصف (اختياري)</label>
            <textarea name="drugDescription_${drugCounter}" placeholder="أضف وصف إضافي للدواء..." rows="3"></textarea>
        </div>
    `;
    
    container.appendChild(groupDiv);
    
    // تمرير سلس للمجموعة الجديدة
    setTimeout(() => {
        groupDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// حذف دواء
function removeDrug(id) {
    const group = document.getElementById(`drugGroup_${id}`);
    group.style.animation = 'slideDown 0.3s ease reverse';
    
    setTimeout(() => {
        group.remove();
    }, 300);
}

// جمع بيانات جميع الأدوية
function getAllDrugsData() {
    const drugs = [];
    const groups = document.querySelectorAll('.drug-group');
    
    groups.forEach((group, index) => {
        const id = group.id.split('_')[1];
        const drugName = group.querySelector(`[name="drugName_${id}"]`).value.trim();
        const drugPrice = group.querySelector(`[name="drugPrice_${id}"]`).value.trim();
        const pharmacyName = group.querySelector(`[name="pharmacyName_${id}"]`).value.trim();
        const drugDescription = group.querySelector(`[name="drugDescription_${id}"]`).value.trim();
        
        if (drugName && drugPrice && pharmacyName) {
            drugs.push({
                number: index + 1,
                drugName,
                price: drugPrice,
                pharmacy: pharmacyName,
                description: drugDescription
            });
        }
    });
    
    return drugs;
}

// إرسال البيانات
function submitProduct(event) {
    event.preventDefault();
    
    const drugs = getAllDrugsData();
    
    if (drugs.length === 0) {
        alert(' الرجاء إدخال بيانات دواء واحد على الأقل');
        return;
    }
    
    // بناء نص الرسالة
    let drugsText = '';
    drugs.forEach((drug, i) => {
        drugsText += `\n━━━ 💊 الدواء ${i + 1} ━━━\n`;
        drugsText += `   اسم الدواء: ${drug.drugName}\n`;
        drugsText += `   السعر: ${drug.price} ريال\n`;
        drugsText += `   الصيدلية: ${drug.pharmacy}\n`;
        if (drug.description) {
            drugsText += `   الوصف: ${drug.description}\n`;
        }
    });
    
    alert(
        `✅ تم إضافة ${drugs.length} دواء بنجاح!\n\n` +
        `📍 المحافظة: ${currentGovernorate}\n` +
        ` النوع: ${currentRole === 'seller' ? 'بائع' : 'مشتري'}\n` +
        drugsText +
        `\n📅 التاريخ: ${new Date().toLocaleString('ar-YE')}`
    );
    
    // حفظ البيانات
    const productData = {
        governorate: currentGovernorate,
        role: currentRole,
        drugs: drugs,
        timestamp: new Date().toLocaleString('ar-YE')
    };
    
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    products.push(productData);
    localStorage.setItem('products', JSON.stringify(products));
    
    // إعادة تعيين النموذج
    resetForm();
    
    goBackToGovernorates();
}

// إعادة تعيين النموذج
function resetForm() {
    document.getElementById('dynamicDrugs').innerHTML = '';
    drugCounter = 1;
    
    // مسح الحقول في المجموعة الأولى
    const firstGroup = document.getElementById('drugGroup_1');
    firstGroup.querySelectorAll('input, textarea').forEach(field => {
        field.value = '';
    });
}

// تهيئة
window.addEventListener('DOMContentLoaded', () => {
    displayGovernorates(governorates, 'seller');
    displayGovernorates(governorates, 'buyer');
});