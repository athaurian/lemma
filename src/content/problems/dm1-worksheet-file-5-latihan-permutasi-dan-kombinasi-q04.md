---
id: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Permutasi dan Kombinasi (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi"
question_number: 4
question_label: "3b"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q04.py"
source_files:
  - "md_01/worksheets/5_latihan_permutasi_dan_kombinasi.pdf (pp. 7-8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Pages 7-8 work through the solution setup and end with the binomial sum C(7,5) + C(6,4) + C(5,3) + C(4,2) + C(3,1) + C(2,0). The numeric value is completed and verified here."
  - "No rubric or answer key exists for this worksheet. The answer is checked by brute force in the verification script."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Tentukan banyaknya solusi persamaan:

$$x_1 + x_2 + x_3 \le 11, \qquad x_1 \ge 1,\ x_2 \ge 2,\ x_3 \ge 3$$

## Hint

Shift each variable by its lower bound, then add a slack variable to turn the inequality into an equation.

## Solution

Substitute $y_1 = x_1 - 1$, $y_2 = x_2 - 2$ and $y_3 = x_3 - 3$. Then $y_i \ge 0$ and the condition becomes $y_1 + y_2 + y_3 \le 5$. Introduce the slack variable $y_4 = 5 - (y_1 + y_2 + y_3) \ge 0$, so

$$y_1 + y_2 + y_3 + y_4 = 5, \qquad y_i \ge 0.$$

This is a stars-and-bars count with 5 objects in 4 boxes:

$$\binom{5 + 4 - 1}{4 - 1} = \binom{8}{3} = \boxed{56}.$$

The worksheet instead splits the count by the total $n = x_1 + x_2 + x_3$, which can only be $6 \le n \le 11$ because of the lower bounds. For a fixed $n$, the shift leaves $n - 6$ objects in 3 boxes, giving $\binom{n - 4}{2}$ solutions. The worksheet writes each term with the complementary binomial coefficient and sums them in $C$ notation:

$$C(7,5) + C(6,4) + C(5,3) + C(4,2) + C(3,1) + C(2,0) = 21 + 15 + 10 + 6 + 3 + 1 = 56.$$

The count is confirmed by brute force in the verification script.
