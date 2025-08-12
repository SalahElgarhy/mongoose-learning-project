# Mongoose Learning Project 🚀

مشروع صغير لتعلم Mongoose وإدارة قاعدة البيانات مع MongoDB

## 📋 وصف المشروع

هذا مشروع تعليمي بسيط تم إنشاؤه لتعلم أساسيات Mongoose مع Node.js. المشروع يحتوي على API لإدارة المستخدمين مع جميع العمليات الأساسية (CRUD Operations).

## 🛠️ التقنيات المستخدمة

- **Node.js** - البيئة التشغيلية
- **Express.js** - إطار العمل للويب
- **Mongoose** - ODM للتعامل مع MongoDB
- **MongoDB** - قاعدة البيانات
- **bcrypt** - لتشفير كلمات المرور

## 📦 التثبيت والتشغيل

### المتطلبات المسبقة

- Node.js (الإصدار 14 أو أحدث)
- MongoDB (محلي أو MongoDB Atlas)

### خطوات التثبيت

1. **استنساخ المشروع**

   ```bash
   git clone https://github.com/SalahElgarhy/mongoose-learning-project.git
   cd mongoose-learning-project
   ```

2. **تثبيت التبعيات**

   ```bash
   npm install
   ```

3. **إعداد قاعدة البيانات**

   - تأكد من تشغيل MongoDB محلياً أو قم بإنشاء cluster على MongoDB Atlas
   - قم بتحديث connection string في `src/DB/connection.js`

4. **تشغيل المشروع**

   ```bash
   npm start
   # أو للتطوير
   npm run dev
   ```

5. **الخادم سيعمل على**
   ```
   http://localhost:3000
   ```

## 🎯 المميزات المطبقة

### Mongoose Features تم تعلمها:

- ✅ **Schema Definition** - تعريف هيكل البيانات
- ✅ **Schema Validation** - التحقق من صحة البيانات
- ✅ **Custom Validators** - مدققات مخصصة للعمر
- ✅ **Unique Constraints** - فرض تفرد البريد الإلكتروني
- ✅ **Timestamps** - إضافة createdAt و updatedAt تلقائياً
- ✅ **Password Hashing** - تشفير كلمات المرور باستخدام bcrypt
- ✅ **CRUD Operations** - جميع العمليات الأساسية
- ✅ **Query Methods** - findById, find, findOneAndUpdate
- ✅ **Field Selection** - تحديد الحقول المطلوب إرجاعها
- ✅ **Error Handling** - معالجة أخطاء قاعدة البيانات
- ✅ **Validation Errors** - معالجة أخطاء التحقق
- ✅ **Duplicate Key Handling** - معالجة البيانات المكررة

## 📚 API Endpoints

### User Management

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| POST   | `/users/create`     | إنشاء مستخدم جديد    |
| GET    | `/users/find`       | عرض جميع المستخدمين  |
| GET    | `/users/find/:id`   | البحث عن مستخدم محدد |
| PATCH  | `/users/update/:id` | تحديث بيانات مستخدم  |
| DELETE | `/users/delete/:id` | حذف مستخدم           |

### مثال على استخدام API:

#### إنشاء مستخدم جديد

```http
POST /users/create
Content-Type: application/json

{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "password": "securePassword123",
  "age": 25
}
```

#### تحديث بيانات مستخدم

```http
PATCH /users/update/USER_ID
Content-Type: application/json

{
  "name": "أحمد علي",
  "age": 26
}
```

## 🗄️ هيكل قاعدة البيانات

### User Schema

```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed),
  age: Number (18-65),
  isConfirmed: Boolean (default: false),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 📁 هيكل المشروع

```
├── index.js                    # نقطة دخول التطبيق
├── package.json                # تبعيات المشروع
├── src/
│   ├── app.controller.js       # إعداد التطبيق والـ routes
│   ├── DB/
│   │   ├── connection.js       # اتصال قاعدة البيانات
│   │   └── models/
│   │       └── user.model.js   # نموذج المستخدم
│   └── modules/
│       └── user/
│           ├── user.controller.js  # routes المستخدمين
│           └── user.services.js    # منطق الأعمال
```

## 🎓 ما تعلمته من هذا المشروع

1. **إعداد Mongoose** - كيفية الاتصال بـ MongoDB
2. **تصميم Schema** - إنشاء هياكل بيانات محكمة
3. **Validation** - ضمان جودة البيانات المدخلة
4. **Error Handling** - معالجة الأخطاء بطريقة احترافية
5. **RESTful API** - تصميم API متوافق مع معايير REST
6. **Security** - تشفير كلمات المرور وحماية البيانات

## 🐛 التحديات التي واجهتها

- ❌ **Circular Imports** - مشكلة الاستيراد الدائري بين الملفات
- ❌ **Validation Issues** - خطأ في كتابة `require` بدلاً من `required`
- ❌ **Email Updates** - مشكلة تحديث البريد الإلكتروني بسبب unique constraint
- ❌ **Typos** - أخطاء إملائية في أسماء الحقول

## 🔮 التطويرات المستقبلية

- [ ] إضافة JWT Authentication
- [ ] تطبيق pagination للـ users list
- [ ] إضافة file upload للصور الشخصية
- [ ] تطبيق rate limiting
- [ ] إضافة unit tests
- [ ] إنشاء frontend interface

## 🤝 المساهمة

هذا مشروع تعليمي، لكن أي اقتراحات أو تحسينات مرحب بها!

## 📄 الترخيص

هذا المشروع تحت رخصة MIT - راجع ملف LICENSE للتفاصيل.

---

**ملاحظة:** هذا مشروع تعليمي تم إنشاؤه لتعلم Mongoose وليس للاستخدام في بيئة الإنتاج بدون تحسينات أمنية إضافية.
