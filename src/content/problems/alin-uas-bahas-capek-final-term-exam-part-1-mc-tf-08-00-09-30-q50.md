---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q50"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 50
question_label: "50"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'True'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 17)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 17)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source ends the sentence with 'from V to G', the letter G is presumably a typo for W."
---

## Problem

If linear transformations $f$ and $g$ maps vector space $V$ to $W$, $\alpha$ and $\beta$ are scalar, then $\alpha f + \beta g$ is also a linear transformation from $V$ to $G$.

## Hint

Check additivity and homogeneity of $x \mapsto \alpha f(x) + \beta g(x)$ using the linearity of $f$ and $g$.

## Solution

For $x, y \in V$ and scalar $c$:

$$(\alpha f + \beta g)(x + y) = \alpha f(x + y) + \beta g(x + y) = \alpha f(x) + \alpha f(y) + \beta g(x) + \beta g(y),$$

which equals $(\alpha f + \beta g)(x) + (\alpha f + \beta g)(y)$, and similarly

$$(\alpha f + \beta g)(cx) = \alpha f(cx) + \beta g(cx) = c(\alpha f(x) + \beta g(x)).$$

So the sum is linear. It maps into $W$ (the printed G is a typo). The statement is true.

## Rubric Notes

Moodle review: Question 50, Correct, Mark 1.00 out of 1.00. Accepted answer: True.

