/*Hluti 1 – Stuttar spurningar
Skrifaðu svör við þessum spurningum:

Hvað gerir while-lykkja? keyrir kóðan endalaust
Hvað þarf að gerast inni í while-lykkju svo hún stoppi? láta hanna enda á false
Af hverju verður þessi lykkja óendanleg? i er altaf bara 0
let i = 0;

while (i < 5) {
  console.log(i);
  i + 1;
}
Hver er munurinn á: munurinn er að það plúsast 1 við í staðin að 0 er bara 0
i + 1
og

i = i + 1
Hvenær gæti verið hentugt að nota for í stað while? þegar þú veist hvað þu vilt keyra kóðan oft
Hluti 2 – Lagfærðu kóðann */
//Verkefni A
//Lagaðu þennan kóða svo hann prenti tölurnar 0 til 4:

let i = 0;

while (i < 5) {
  console.log(i);
  i = i + 1;
  // eða i++;
}
//Verkefni B
//Lagaðu þennan kóða svo hann prenti tölurnar 1 til 5:

let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

//Hluti 3 – Skrifaðu eigin lykkjur
//Verkefni C
//Skrifaðu while-lykkju sem prentar:
let i = 0;

while (i < 5) {
  console.log(i);
  i = i + 1;
}

0;
1;
2;
3;
4;
//Verkefni D
//Skrifaðu for-lykkju sem prentar:
for (let i = 0; i < 5; i++) {
  console.log(i);
}

0;
1;
2;
3;
4;
//Verkefni E
//Skrifaðu for-lykkju sem prentar tölurnar 5 niður í 1.

niðurstaða: for (let i = 5; i >= 1; i--) {
  console.log(i);
}

5;
4;
3;
2;
1;
//Hluti 4 – Hugsaðu aðeins
//Skoðaðu þennan kóða:

for (let i = 0; i < 5; i = i + 1) {
  console.log(i);
}
//Svaraðu:

//Hvar byrjar talningin? let i = 0;
//Hvenær stoppar lykkjan? eftir 5 keyrslur (i < 5)
//Hvað gerist eftir hverja umferð? bætir við +1 (i = i + 1)
//Hverjar tölur birtast? 0 1 2 3 4
//Aukaverkefni
//Verkefni F
//Skrifaðu lykkju sem leggur saman tölurnar 1 til 5 og prentar summuna.

//Vænt niðurstaða:
let summa = 0;

for (let i = 1; i <= 5; i++) {
  summa += i;
}
console.log(summa);

15;
