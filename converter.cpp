#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

// تحويل رقم او حرف الى قيمته: '7' -> 7 , 'F' -> 15
int digitValue(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    return toupper(c) - 'A' + 10;
}

// تحويل قيمة الى رقم او حرف: 15 -> 'F'
char digitChar(int v) {
    return "0123456789ABCDEF"[v];
}

// من اي نظام (2 / 8 / 10 / 16) الى عشري
// الفكرة: نمشي على الارقام من اليسار, نضرب الناتج في الاساس ونضيف الرقم
long long toDecimal(const string& s, int base) {
    long long result = 0;
    for (char c : s)
        result = result * base + digitValue(c);
    return result;
}

// من عشري الى اي نظام
// الفكرة: نقسم على الاساس ونحفظ الباقي, وبعدين نعكس الباقي
string fromDecimal(long long n, int base) {
    if (n == 0) return "0";
    string out = "";
    while (n > 0) {
        out += digitChar(n % base); // الباقي هو الرقم التالي
        n /= base;                  // نكمل على خارج القسمة
    }
    reverse(out.begin(), out.end()); // الباقي بيطلع بالعكس
    return out;
}

int main() {
    string input;
    int from;
    cout << "Enter number: ";  cin >> input;
    cout << "From base (2/8/10/16): "; cin >> from;

    long long dec = toDecimal(input, from); // الخطوة 1: الى عشري
    cout << "Binary : " << fromDecimal(dec, 2)  << endl; // الخطوة 2: لباقي الانظمة
    cout << "Octal  : " << fromDecimal(dec, 8)  << endl;
    cout << "Decimal: " << dec                  << endl;
    cout << "Hex    : " << fromDecimal(dec, 16) << endl;
    return 0;
}