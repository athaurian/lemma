---
id: "dm1-preclass-quiz-13-q03"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 3
question_label: "3"
points: 12
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "short-answer"
correct_choice: "3491888400"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 marked Correct (12.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
---

## Problem

Terdapat 12 mahasiswa yang akan menempati 20 kursi pada suatu baris bagian atas di auditorium. Mahasiswa-mahasiswa tersebut mengenakan warna kaos berbeda, antara lain: 4 mahasiswa mengenakan kaos hijau, 3 mahasiswa mengenakan kaos biru, dan 5 mahasiswa mengenakan kaos kuning. Jika dilihat dari panggung, wajah setiap mahasiswa tidak terlalu jelas (sehingga mereka hanya dapat dibedakan berdasarkan warna kaosnya). Hitunglah berapa banyak cara/posisi duduk 12 mahasiswa tersebut di 20 kursi yang telah disebutkan di atas.

Jawaban berupa hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500)

## Hint

Choose which 12 of the 20 seats are occupied, then arrange the four green, three blue, and five yellow shirts in them with a multinomial coefficient.

## Solution

First choose the 12 occupied seats, then assign the shirt colors to them:

$$\binom{20}{12} \cdot \frac{12!}{4!\,3!\,5!} = 125970 \cdot 27720 = \boxed{3491888400}.$$

Equivalently, $\binom{20}{4}\binom{16}{3}\binom{13}{5} = 3491888400$.

## Rubric Notes

Official answer: $3491888400$. The source prints 12 points for this question. The answer key is embedded in the quiz export and no separate rubric document exists. SymPy check: $\binom{20}{12}\frac{12!}{4!3!5!} = 3491888400$.
