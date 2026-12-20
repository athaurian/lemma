---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q08"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 8
question_label: "8"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\langle a, b \rangle = b_{1} + a_{2}b_{2} + 3a_{3}b_{3}$'
  - key: 'b'
    text: '$\langle a, b \rangle = 2a_{1}b_{1} + a_{2}b_{2}$'
  - key: 'c'
    text: '$f(a, b) = 4a_{1}b_{1} + a_{2}b_{2} - a_{3}b_{3}$'
  - key: 'd'
    text: '$f(a, b) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given vector space $R^{3}$ and any vector $a = (a_{1}, a_{2}, a_{3})$ and $b = (b_{1}, b_{2}, b_{3})$, the function that is an inner product in $R^{3}$ is...

a. $\langle a, b \rangle = b_{1} + a_{2}b_{2} + 3a_{3}b_{3}$

b. $\langle a, b \rangle = 2a_{1}b_{1} + a_{2}b_{2}$

c. $f(a, b) = 4a_{1}b_{1} + a_{2}b_{2} - a_{3}b_{3}$

d. $f(a, b) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$

## Hint

An inner product must be symmetric, bilinear, and positive definite. Test each candidate on the standard basis vectors, for example $e_{1}$ and $e_{3}$.

## Solution

An inner product on $R^{3}$ must satisfy $f(a,a) > 0$ for every $a \neq 0$.

- a. The term with $a_{1}$ is missing, so $f(e_{1}, e_{1}) = 0$ while $e_{1} \neq 0$.
- b. The term with $a_{3}$ is missing, so $f(e_{3}, e_{3}) = 0$.
- c. $f(e_{3}, e_{3}) = -1 < 0$.
- d. $f(a,a) = a_{1}^{2} + 2a_{2}^{2} + a_{3}^{2} > 0$ for $a \neq 0$, and the expression is symmetric and bilinear.

Only option d is positive definite, so it is the inner product.

## Rubric Notes

Moodle review: Question 8, Correct, Mark 1.00 out of 1.00. Accepted answer: $f(a, b) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$.

