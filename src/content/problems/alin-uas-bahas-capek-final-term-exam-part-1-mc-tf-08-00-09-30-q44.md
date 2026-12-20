---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q44"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 44
question_label: "44"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$T : V \longrightarrow W, T(v) = -v$'
  - key: 'b'
    text: '$T : R^{2} \longrightarrow R^{3}, T : (a, b) \mapsto (0, a, -a - b)$'
  - key: 'c'
    text: '$T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$'
  - key: 'd'
    text: '$T : V \longrightarrow W, T(a) = 0$'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 15)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 15)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Example of a non linear transformation is ...

a. $T : V \longrightarrow W, T(v) = -v$

b. $T : R^{2} \longrightarrow R^{3}, T : (a, b) \mapsto (0, a, -a - b)$

c. $T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$

d. $T : V \longrightarrow W, T(a) = 0$

## Hint

A linear transformation must satisfy $T(x + y) = T(x) + T(y)$ and $T(cx) = cT(x)$. Look for a product of the input coordinates.

## Solution

- a. $T(v) = -v$ is linear: $- (v + w) = -v - w$ and $-(cv) = c(-v)$.
- b. Each coordinate is a linear function of $(a,b)$, so $T$ is linear.
- d. The zero map is linear.
- c. Fails additivity.

$$T((1,0) + (0,1)) = T(1,1) = (1, 3), \qquad T(1,0) + T(0,1) = (0,2) + (0,1) = (0,3),$$

and $(1,3) \neq (0,3)$. The product $ab$ is not linear.

## Rubric Notes

Moodle review: Question 44, Correct, Mark 1.00 out of 1.00. Accepted answer: $T : (a, b) \mapsto (ab, 2a + b)$.

