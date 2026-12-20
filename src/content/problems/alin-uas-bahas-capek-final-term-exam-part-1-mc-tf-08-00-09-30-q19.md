---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q19"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 19
question_label: "19"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\operatorname{distance}(u, v) = \operatorname{distance}(u, z) + \operatorname{distance}(z, v)$'
  - key: 'b'
    text: '$|u + v| = |u - v|$ if and only if $\langle u, v \rangle = 0$'
  - key: 'c'
    text: '$|u + v|^{2} = |u|^{2} + |v|^{2}$'
  - key: 'd'
    text: 'For every vector $u$ and $v$ in inner product space $V$ with $\alpha$ as the angle between $u$ and $v$, $-1 \le \cos \alpha \le 1$ holds'
correct_choice: 'a'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 8)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible: the selected answer a is marked incorrect, and the discussion annotation highlights d."
  - "Several options are not true in general. Option a fails the equality case of the triangle inequality, option c holds only when u and v are orthogonal, so the question is ambiguous. a is the clearest counterexample."
---

## Problem

The INCORRECT statement is ...

a. $\operatorname{distance}(u, v) = \operatorname{distance}(u, z) + \operatorname{distance}(z, v)$

b. $|u + v| = |u - v|$ if and only if $\langle u, v \rangle = 0$

c. $|u + v|^{2} = |u|^{2} + |v|^{2}$

d. For every vector $u$ and $v$ in inner product space $V$ with $\alpha$ as the angle between $u$ and $v$, $-1 \le \cos \alpha \le 1$ holds

## Hint

Recall the triangle inequality for a distance induced by a norm and the expansion of $|u + v|^{2}$.

## Solution

- a. Incorrect in general. The triangle inequality gives $\operatorname{distance}(u, v) \le \operatorname{distance}(u, z) + \operatorname{distance}(z, v)$, with equality only when $z$ lies between $u$ and $v$ on the segment. In $R$ with $u = 0$, $v = 1$, $z = 2$: the left side is $1$ and the right side is $3$.
- b. Correct: $|u + v|^{2} - |u - v|^{2} = 4\langle u, v \rangle$, so equal lengths are equivalent to $\langle u, v \rangle = 0$.
- c. Not true in general either: $|u + v|^{2} = |u|^{2} + |v|^{2} + 2\langle u, v \rangle$, which equals $|u|^{2} + |v|^{2}$ only when $u$ and $v$ are orthogonal. It is the Pythagorean identity under that extra hypothesis.
- d. Correct by the Cauchy-Schwarz inequality, since $\cos \alpha = \frac{\langle u, v \rangle}{|u||v|}$ for nonzero $u$ and $v$.

Option a is the clearest incorrect statement. Note that c is only conditionally true, so the item has more than one defect.

## Rubric Notes

Moodle review: Question 19, Incorrect, Mark 0.00 out of 1.00. The selected answer a was marked wrong. The document does not print the key. The discussion annotation on page 8 highlights d.

