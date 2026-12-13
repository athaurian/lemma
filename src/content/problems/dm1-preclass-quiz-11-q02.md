---
id: "dm1-preclass-quiz-11-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 – Aturan Berhitung (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-11"
question_number: 2
question_label: "2"
points: 25
language: "id"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_11.md"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle quiz attempt-review export (grade 100.00/100.00). The source embeds the official correct answer for every question and feedback for Questions 2-5."
  - "The source prints no academic year or term. Both are Unknown. The attempt dates (November 2026) suggest 2026/2027 odd, but that is not printed in the export."
---

## Problem

Berapa banyaknya string panjang 6 yang dapat dibentuk dari huruf-huruf pada string OLAHRAGA yang mengandung substring GA atau HAL?

Contoh string: LORAGA, ROLAGA, HALARO

Jawaban ditulis dalam bentuk hasil akhir bilangan bulat tanpa separator apapun (misal 1400500)

## Hint

Use inclusion-exclusion over the two substrings. When you count arrangements, glue each required substring into a single block and account for the three repeated A's.

## Solution

The letters of OLAHRAGA form the multiset $\{A,A,A,G,H,L,O,R\}$. Apply inclusion-exclusion to the two substrings.

$$N = N(\text{GA}) + N(\text{HAL}) - N(\text{GA} \land \text{HAL}).$$

**Strings containing GA.** Glue GA into one block. The block and four single letters are arranged, where the four letters are a sequence from $\{A,A,H,L,O,R\}$. The number of length-4 sequences from that multiset is

$$\binom{4}{2}\cdot 4\cdot 3 + \binom{4}{1}\cdot 4\cdot 3\cdot 2 + 4\cdot 3\cdot 2\cdot 1 = 72 + 96 + 24 = 192,$$

counting the cases with both A's, one A, and no A. The block occupies any of 5 positions among the 5 units, and $N(\text{GA}) = 5 \cdot 192 = 960$.

**Strings containing HAL.** Glue HAL into one block. The block and three single letters are arranged, where the three letters are a sequence from $\{A,A,G,O,R\}$:

$$\binom{3}{2}\cdot 3 + \binom{3}{1}\cdot 3\cdot 2 + 3\cdot 2\cdot 1 = 9 + 18 + 6 = 33.$$

The block occupies any of 4 positions among the 4 units, and $N(\text{HAL}) = 4 \cdot 33 = 132$.

**Strings containing both.** The units GA, HAL, and one extra letter from $\{A,O,R\}$ produce $3 \cdot 3 \cdot 2 \cdot 1 = 18$ arrangements.

The inclusion-exclusion count is

$$N = 960 + 132 - 18 = \boxed{1074}.$$

## Rubric Notes

Point weight printed in the source: 25 points.

Official answer key (verbatim): **Correct answer:** 1074

Official feedback (verbatim, formulas in KaTeX, placeholder patterns in code spans):

Perlu dihitung jumlah variasi string mengandung "GA" (anggap sebagai $n_1$) dan jumlah variasi yang mengandung "HAL" (anggap sebagai $n_2$) tetapi tidak mengandung "GA" dan "HAL" secara bersamaan (anggap sebagai $m$). Dengan kata lain, $n_1 + n_2 - m$

Untuk $n_2$:\
Kasus 1: terisi `AA_`\
3 cara untuk mengisi posisi "\_"\
$4\cdot 3\cdot 2\cdot 1$ cara untuk mengubah posisi HAL A A \_\
Total $= 3 \cdot (4\cdot 3\cdot 2\cdot 1)/2 = 36$\
Kasus 2: terisi huruf berbeda (ORA, OGA, RAG, ORG) => $4\cdot 3\cdot 2\cdot 1 = 24$\
Ada 4 kasus untuk kasus 2, menjadi $24\cdot 4 = 96$\
Total $n_2 = 96 + 36 = 132$

Untuk $n_1$:\
Kasus 1: terisi `AA X Y`\
$4\cdot 3$ cara untuk mengisi posisi X dan Y\
$5\cdot 4\cdot 3\cdot 2\cdot 1$ cara untuk mengubah posisi GA A A Y X\
Total $= (4\cdot 3)\cdot (5\cdot 4\cdot 3\cdot 2\cdot 1)/(2\cdot 2) = 360$\
Kasus 2: terisi huruf berbeda (OLAH, OLAR, LAHR, LOHR, ROHA) => $5\cdot 4\cdot 3\cdot 2\cdot 1 = 120$\
Ada 5 kasus untuk kasus 2, menjadi $120\cdot 5 = 600$\
Total $n_1 = 360 + 600 = 960$

$m = 3 \cdot 3 \cdot 2 \cdot 1 = 18$

$n_1 + n_2 - m = 1074$ variasi string mengandung GA atau HAL

The answer $1074$ was re-checked by brute-force enumeration of all 3720 length-6 strings over the multiset, and it matches.
