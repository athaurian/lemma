---
id: "dm2-quiz-03-q04"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Matematika Diskret 2 - Relations"
paper_slug: "dm2-quiz-03"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The statement is recovered from the solution sheet (p. 4)."
  - "The paper prints only the date (Rabu, 3 Mei 2023); academic year and term are inferred from it as 2022/2023 Even."
  - "The rubric's transitivity counterexample (a = 2, b = 2, c = 3) does not satisfy a R b; the conclusion is still correct. See the Verification Note."
---

## Problem

4. Diberikan sebuah relasi biner $R$ pada himpunan bilangan bulat $Z$, yang didefinisikan sebagai berikut:

$a\ R\ b$ jika dan hanya jika $a + b = 7$

Apakah relasi $R$ merupakan relasi ekuivalen? Buktikan dan jelaskan jawabanmu!

## Hint

An equivalence relation is reflexive, symmetric, and transitive. Test each property of $a + b = 7$ separately. One failed property is enough.

## Solution

Here $R = \{(a, b) \in \mathbb{Z} \times \mathbb{Z} \mid a + b = 7\}$.

**Reflexive?** $a\,R\,a$ means $2a = 7$, which has no integer solution. Also $0 + 0 \neq 7$ means $(0, 0) \notin R$, which shows $R$ is not reflexive.
**Symmetric?** If $a + b = 7$ then $b + a = 7$, and symmetry is satisfied.
**Transitive?** Since $3 + 4 = 7$ and $4 + 3 = 7$, both $3\,R\,4$ and $4\,R\,3$ are in $R$, but $3 + 3 = 6 \neq 7$ means $(3, 3) \notin R$. Hence $R$ is not transitive.

Because $R$ fails reflexivity (and transitivity), it is not an equivalence relation.

## Rubric Notes

Official solution, p. 4, verbatim (math in KaTeX):

Untuk dapat membuktikan mengapa relasi R merupakan relasi ekuivalen, maka kita harus menunjukkan bahwa relasi R memenuhi sifat refleksif, simetri, dan transitif

**Bukti refleksif.** Untuk memenuhi sifat refleksif, setiap elemen dalam himpunan harus berhubungan dengan dirinya sendiri melalui relasi. Dalam kasus ini, kita perlu memeriksa apakah setiap bilangan bulat $a$ memenuhi $a\,R\,a$, yaitu $a + a = 7$. Namun, tidak ada bilangan bulat yang ketika dijumlahkan dengan dirinya sendiri akan menghasilkan 7. Oleh karena itu, relasi R tidak memenuhi sifat refleksif.
**Bukti simetri.** Untuk memenuhi sifat simetris, jika $a\,R\,b$, maka $b\,R\,a$ juga harus terpenuhi. Dalam hal ini, jika $a + b = 7$, maka kita perlu memeriksa apakah $b + a$ juga sama dengan 7. Jika $a + b = 7$, maka $b + a$ juga sama dengan 7 karena penjumlahan bilangan bulat bersifat komutatif. Oleh karena itu, R memenuhi sifat simetrisitas.
**Bukti transitif.** Untuk memenuhi sifat transitif, jika $a\,R\,b$ dan $b\,R\,c$ terpenuhi, maka $a\,R\,c$ juga harus terpenuhi. Dalam kasus ini, jika $a + b = 7$ dan $b + c = 7$, kita perlu memeriksa apakah $a + c$ juga sama dengan 7. Jika $a + b = 7$ dan $b + c = 7$, kita dapat menjumlahkan kedua persamaan tersebut:

$$(a + b) + (b + c) = 7 + 7$$

$$a + b + b + c = 14$$

$$a + 2b + c = 14$$

Namun, tidak ada jaminan bahwa $a + 2b + c$ akan selalu sama dengan 7. Misalnya, jika kita memilih $a = 2$, $b = 2$, dan $c = 3$, maka $a + 2b + c = 2 + 2(2) + 3 = 9$, yang tidak sama dengan 7. Oleh karena itu, R tidak memenuhi sifat transitif.

Dengan demikian, berdasarkan analisis di atas, dapat disimpulkan bahwa relasi R tidak merupakan relasi ekuivalen karena tidak memenuhi sifat refleksif dan transitif. Dari pembuktian refleksif saja seharusnya sudah cukup untuk membuktian bahwa relasi R bukan relasi ekuivalen.

[Verification Note: The transitivity example $a=2, b=2, c=3$ is invalid because $2 + 2 = 4 \neq 7$ means $a\,R\,b$ fails. A valid counterexample is $a=3, b=4, c=3$: $3+4=7$ and $4+3=7$, but $3+3=6 \neq 7$. The conclusion that $R$ is not an equivalence relation is correct (checked with Python).]