---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q46"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 46
question_label: "46"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$(T_{1} \circ T_{2})(x) = T_{1}(T_{2}(x))$'
  - key: 'b'
    text: '$(-T_{1}) \circ (kT_{2}) = -k[T_{1} \circ T_{2}]$'
  - key: 'c'
    text: 'If $T_{1}$ and $T_{2}$ are injective (one-to-one) then $\operatorname{Kernel}(T_{2} \circ T_{1}) = \{0\}$'
  - key: 'd'
    text: '$[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 16)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 16)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These are properties of the composition of two linear operator $T_{1}$ and $T_{2}$ in Euclidean space, except...

a. $(T_{1} \circ T_{2})(x) = T_{1}(T_{2}(x))$

b. $(-T_{1}) \circ (kT_{2}) = -k[T_{1} \circ T_{2}]$

c. If $T_{1}$ and $T_{2}$ are injective (one-to-one) then $\operatorname{Kernel}(T_{2} \circ T_{1}) = \{0\}$

d. $[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$

## Hint

Apply each operator to a vector and compare with the matrix product, remembering that $[T(x)] = [T][x]$.

## Solution

- a. This is the definition of composition.
- b. For every $x$: $(-T_{1})(kT_{2}(x)) = -k\,T_{1}(T_{2}(x))$, so the identity holds.
- c. If both are injective, then $(T_{2} \circ T_{1})(x) = 0$ gives $T_{1}(x) = 0$ (injectivity of $T_{2}$) and then $x = 0$ (injectivity of $T_{1}$), so the kernel is $\{0\}$.
- d. For $x$: $[T_{1} \circ T_{2}][x] = [T_{1}(T_{2}(x))] = [T_{1}][T_{2}][x]$, so the correct identity is $[T_{1} \circ T_{2}] = [T_{1}][T_{2}]$, with the factors in the same order as the composition. Option d reverses them and is the exception.

## Rubric Notes

Moodle review: Question 46, Correct, Mark 1.00 out of 1.00. Accepted answer: $[T_{1} \circ T_{2}] = [T_{2}][T_{1}]$.

