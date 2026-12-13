---
id: dm1-postclass-quiz-07-ab-q03
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 07 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-07-a
question_number: 3
question_label: 3A
points: 30
language: id
topics:
- sets
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 3)
rubric_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 3)
has_diagram: true
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (27 November 2026) and the archive filename.
- The solution's Venn diagram (M only / both / IK only) is reproduced as a TikZ figure from the numbers printed in the source.
duplicate_of: dm1-postclass-quiz-07-ab-q09
also_appeared_in:
- dm1-postclass-quiz-07-ab-q09
---

## Problem

3. [30 poin] Tipe A. Dalam sebuah kelas yang terdiri atas 60 mahasiswa, diketahui bahwa:

- 32 mahasiswa mengambil mata kuliah Matematika.
- 28 mahasiswa mengambil mata kuliah Ilmu Komputer.
- 15 mahasiswa mengambil kedua mata kuliah tersebut.

Jawab pertanyaan berikut ini, hitung sampai angka akhir!

a. Banyak mahasiswa yang mengambil minimal salah satu dari kedua mata kuliah tersebut

b. Banyak mahasiswa yang tidak mengambil kedua mata kuliah tersebut.

c. Banyak mahasiswa yang hanya mengambil tepat satu dari kedua mata kuliah tersebut.

## Hint

Use inclusion-exclusion for the union. For "neither", take the complement of the union inside the 60-student universe. For "exactly one", subtract the intersection from the union.

## Solution

**Part a.** Let $M$ be the set of students taking Matematika and $IK$ the set taking Ilmu Komputer, with $|M| = 32$, $|IK| = 28$, $|M \cap IK| = 15$, and $|U| = 60$. By inclusion-exclusion,

$$|M \cup IK| = |M| + |IK| - |M \cap IK| = 32 + 28 - 15 = \boxed{45}.$$

**Part b.** The students taking neither course form the complement of $M \cup IK$:

$$\left|\overline{M \cup IK}\right| = |U| - |M \cup IK| = 60 - 45 = \boxed{15}.$$

**Part c.** The students taking exactly one course are those in the union but not in the intersection:

$$|M \cup IK| - |M \cap IK| = 45 - 15 = \boxed{30}.$$

The Venn diagram confirms this: $32 - 15 = 17$ students take only Matematika, $15$ take both, and $28 - 15 = 13$ take only Ilmu Komputer, so $17 + 13 = 30$ take exactly one.

![Venn diagram for Tipe A with M only 17, both 15, and IK only 13](/diagrams/dm1-postclass-quiz-07-ab-q03-fig1.svg)

## Rubric Notes

Point weights printed in the source: 30 points, split across three sub-questions (a, b, c) with a maximum of 10 points each (shared by Tipe A and Tipe B).

Official answers for Tipe A (verbatim from the solution PDF, math in KaTeX):
- a. $32 + 28 - 15 = 45$, karena $|M \cup IK| = |M| + |IK| - |M \cap IK|$
- b. $60 - 45 = 15$, karena $\left|\overline{M \cup IK}\right| = |\text{semesta}| - |M \cup IK|$
- c. $45 - 15 = 30$, karena sama dengan $|M \cup IK| - |M \cap IK|$

The official solution also prints the Venn diagram values 17, 15, 13 for Tipe A.

Rubrik Penilaian A dan B, untuk setiap sub soal (verbatim):
- jawaban angka benar dengan penjelasan (bisa berupa diagram venn): 10
- jawaban angka benar tanpa penjelasan: 7
- jawaban angka salah dengan penjelasan: 3
- jawaban angka salah tanpa penjelasan: 1
