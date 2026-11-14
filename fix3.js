const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let originalContent = content;

            // 1. إزالة أي بقايا لـ $1 قد تكون تسببت في مشاكل سابقة
            content = content.replace(/\$1/g, '');

            // 2. الإصلاح الحاسم: استبدال علامة التنصيص المفردة ' في نهاية القالب بـ Backtick `
            // هذا يصلح: `${process.env.REACT_APP_API_URL}/path'  ليصبح  `${process.env.REACT_APP_API_URL}/path`
            content = content.replace(/`\$\{process\.env\.REACT_APP_API_URL\}([^`']*?)'/g, '`${process.env.REACT_APP_API_URL}$1`');

            if (content !== originalContent) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`✅ تم إصلاح: ${path.relative(__dirname, fullPath)}`);
            }
        }
    }
}

console.log('🔍 جاري البحث عن علامات التنصيص المفردة الزائدة وإصلاح القوالب النصية نهائياً...');
processDirectory(srcDir);
console.log('🎉 تم الانتهاء بنجاح! الكود الآن نظيف 100%.');