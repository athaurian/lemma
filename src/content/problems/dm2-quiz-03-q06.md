---
id: "dm2-quiz-03-q06"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Matematika Diskret 2 - Relations"
paper_slug: "dm2-quiz-03"
question_number: 6
question_label: "6a-c"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (pp. 6-7)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (pp. 6-7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The statement is recovered from the solution sheet (pp. 6-7)."
  - "The paper prints only the date (Rabu, 3 Mei 2023); academic year and term are inferred from it as 2022/2023 Even."
  - "The source's closing legend (N, Z, R) is kept in the Rubric Notes."
---

## Problem

6. Tentukan apakah relasi-relasi di bawah ini merupakan *partially ordered set* (poset) atau *strict partial order*. Jika poset, tentukan apakah relasi tersebut termasuk *total order* atau *well-ordered set*, atau keduanya. Jelaskan.

a. $(N, <)$
b. $(R, \le)$
c. Himpunan semua kata yang hanya diawali oleh alfabet $\{a, b, c\}$ dan memiliki panjang kata yang sama, dengan relasi orde "lexicographic" (yaitu, sebuah kata dianggap lebih kecil daripada kata lain jika urutan huruf-hurufnya lebih awal atau sama dalam alfabet).

## Hint

For a strict partial order check irreflexivity and transitivity. For a poset check reflexivity, antisymmetry, and transitivity. Totality means any two elements are comparable. Well-ordering means every nonempty subset has a least element.

## Solution

**a.** $(N, <)$ is a strict partial order: $n < n$ is never true (irreflexive) and $<$ is transitive. It is in fact a strict total order, and $N$ is well-ordered by $<$, but the question only asks for the further poset classification when the relation is a poset.

**b.** $(R, \le)$ is a poset: $x \le x$ (reflexive), $x \le y$ and $y \le x$ imply $x = y$ (antisymmetric), and $\le$ is transitive. It is a total order, since any two reals are comparable. It is not well-ordered: the open interval $(0, 1)$ has no least element (and $R$ itself has none either).

**c.** Fix a length $n$ and take the words over $\{a, b, c\}$ of length $n$ under lexicographic order. This is a poset (reflexive, antisymmetric, transitive). It is a total order: two words of the same length are compared letter by letter and at the first differing position one letter is earlier in the alphabet. It is well-ordered: for fixed $n$ the set is finite ($3^{n}$ words), and every nonempty subset of a finite totally ordered set has a least element. The least word is $aa\cdots a$ ($n$ letters).

## Rubric Notes

Official solution, pp. 6-7, verbatim (math in KaTeX, bullet markers normalized to paragraphs):

**a.** $(N, <)$ adalah strict partial order karena bersifat irrefleksif sesuai dari relasi "<".

**b.** $(R, \le)$ adalah partially ordered set (poset) serta merupakan total order, tetapi bukan well-ordered set karena tidak memiliki elemen terkecil (minimal) dalam himpunan bilangan riil yang sesuai dengan relasi "$\le$".

**c.** Himpunan semua kata yang hanya diawali oleh alfabet $\{a, b, c\}$ dan memiliki panjang kata yang sama, dengan relasi orde "lexicographic" (yaitu, sebuah kata dianggap lebih kecil daripada kata lain jika urutan huruf-hurufnya lebih awal atau sama dalam alfabet).

Dalam kasus ini, kita memiliki himpunan semua kata yang hanya diawali oleh alfabet $\{a, b, c\}$ dan memiliki panjang kata yang sama, dengan relasi orde "lexicographic" (urutan leksikografis). Dalam relasi ini, sebuah kata dianggap lebih kecil daripada kata lain jika urutan huruf-hurufnya lebih awal atau sama dalam alfabet.

**1. Partially Ordered Set (Poset):** Untuk menjadi poset, relasi harus memenuhi tiga sifat: refleksif, antisimetri, dan transitif.

**Refleksif:** Dalam kasus ini, setiap kata akan dianggap lebih kecil dari atau sama dengan dirinya sendiri, karena urutan hurufnya sama. Jadi, sifat refleksif terpenuhi.

**Antisimetri:** Dalam relasi leksikografis, tidak mungkin ada dua kata yang memiliki urutan huruf yang sama dan saling lebih kecil dari satu sama lain secara bersamaan. Jadi, sifat antisimetri terpenuhi.

**Transitif:** Jika kata A lebih kecil dari kata B dan kata B lebih kecil dari kata C, maka kata A pasti lebih kecil dari kata C berdasarkan urutan hurufnya. Jadi, sifat transitif terpenuhi.

Dengan demikian, relasi tersebut merupakan partially ordered set (poset).

**2. Total Order atau Well-Ordered Set:** Untuk menjadi total order, relasi harus memenuhi sifat-sifat poset dan juga setiap dua elemen dalam himpunan harus dapat dibandingkan satu sama lain (masing-masing lebih kecil dari, lebih besar dari, atau sama dengan yang lain).

Dalam kasus semua kata yang hanya diawali oleh alfabet $\{a, b, c\}$ dan memiliki panjang kata yang sama, dengan relasi orde "lexicographic" (yaitu, sebuah kata dianggap lebih kecil daripada kata lain jika urutan huruf-hurufnya lebih awal atau sama dalam alfabet). Maka terdapat perbandingan antar elemen-elemennya. Serta terdapat elemen terkecil (minimum) untuk setiap himpunan yang panjang katanya sama (Contoh untuk panjang kata 1 yaitu "a", untuk panjang kata 2 yaitu "aa", dst.) maka termasuk dalam total order dan well-ordered set.

Jadi, relasi yang diberikan merupakan partially ordered set (poset), serta total order dan well-ordered set.

Keterangan: N = himpunan bilangan asli/natural, Z = himpunan bilangan bulat, R = himpunan bilangan riil.