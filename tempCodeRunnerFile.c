#include<stdio.h>
#include<stdio.h>

void hitungLuasSegiempat(int *panjang, int *lebar, float *luas){
        *luas = ((*panjang) * (*lebar));
    }

    void hitungLuasSegitiga(int alas, int tinggi, float *luas){
       *luas = (alas * tinggi) / 2.0f;
    }

    int jumlahderet(int n){
        if(n==1){
            return 1;
        }
        return n + jumlahderet(n-1);
    }

int main () {
    system("cls");

    
    int menu, panjang, lebar, alas, tinggi, batas;
    float LuasSegiempat, LuasSegitiga;

    printf("Program luas\n");
    printf("Menu : \n 1. Luas Segiempat \n 2. Luas Segitiga \n 3. Jumlah Deret Bilangan Asli");

    printf("\nMasukan Menu : ");
    scanf("%d", &menu);

    switch(menu){
        case 1 :
        printf("Ketik Panjang : ");
        scanf("%d", &panjang);
        printf("Ketik Lebar\n : ");
        scanf("%d", &lebar);
        hitungLuasSegiempat(&panjang, &lebar, &LuasSegiempat);
        printf("Luas Segiempat adalah %2.f", LuasSegiempat);
        break;

        case 2 : 
        printf("Ketik Alas\n : ");
        scanf("%d", &alas);
        printf("Ketik Tinggi\n : ");
        scanf("%d", &tinggi);
        hitungLuasSegitiga(&alas, &tinggi, &LuasSegitiga);
        printf("Luas Segitiga adalah %.2f", LuasSegitiga);
        break;

        case 3 :
        printf("Ketik Bilangan Batas : ");
        scanf("%d", &batas);
        int hasil = jumlahderet(batas);  // Memanggil fungsi rekursif
        printf("Jumlah Deret = %d\n", hasil);
        break;

        default :
        printf("Pilihan tidak ada \n");
    }


    return 0;

}