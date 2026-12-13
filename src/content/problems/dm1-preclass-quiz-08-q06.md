---
id: "dm1-preclass-quiz-08-q06"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 6)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 6 answer key)"
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Moodle multianswer with three sub-questions, each a multiple choice. The export's trailing Choices block repeats only the first sub-question's options."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
---

## Problem

Diberikan dua fungsi yang memetakan himpunan bilangan bulat $(\mathbb{Z})$ ke himpunan bilangan bulat $(\mathbb{Z})$ sebagai berikut:

$f(x) = x-5$

$g(x) = 5x+2$

a. Manakah yang merepresentasikan $f^{-1}(x)$?

- $f^{-1}(x) = x+5$
- $f^{-1}(x) = 5-x$
- $f$ tidak invertible

b. Manakah yang merepresentasikan $g^{-1}(x)$?

- $g^{-1}(x) = \frac{x-2}{5}$
- $g^{-1}(x) = \frac{x+2}{5}$
- $g$ tidak invertible

c. Manakah yang merepresentasikan $(g \circ f)(x)$?

- $(g \circ f)(x) = 5x - 23$
- $(g \circ f)(x) = 5x - 3$
- $(g \circ f)(x) = 5x + 7$

## Hint

A function $\mathbb{Z} \to \mathbb{Z}$ has an inverse function only when it is both injective and surjective. For the composition, substitute $f$ into $g$ and expand.

## Solution

**a.** The map $f(x) = x-5$ is bijective on $\mathbb{Z}$, since $x-5 = y-5$ implies $x = y$ and $f(y+5) = y$ for every $y$. Its inverse is $f^{-1}(x) = \boxed{x+5}$.

**b.** The map $g(x) = 5x+2$ is injective but not surjective onto $\mathbb{Z}$. Its image is $\{\dots,-3,2,7,12,\dots\} = \{5k+2 \mid k \in \mathbb{Z}\}$, and $0$ has no integer preimage, since $5x+2 = 0$ has the solution $x = -\frac{2}{5}$. No inverse function $\mathbb{Z} \to \mathbb{Z}$ exists, so the answer is that $g$ tidak invertible. On its image the inverse rule would be $\frac{x-2}{5}$, which is not an integer for every $x$.

**c.** $(g \circ f)(x) = g(f(x)) = g(x-5) = 5(x-5)+2 = 5x-25+2 = \boxed{5x-23}$.

## Rubric Notes

Point weight printed in the source: 15.00 out of 15.00 (Question 6, state Correct), with each sub-question marked 1.00 out of 1.00.

Official answer key (verbatim, math in KaTeX):
- a. $f^{-1}(x) = x+5$
- b. $g$ tidak invertible
- c. $(g \circ f)(x) = 5x - 23$

Parts a and c were re-checked with SymPy (solving $y = f(z)$ and expanding $g(f(x))$), and part b follows from the image $\{5k+2\}$ missing $0$.
