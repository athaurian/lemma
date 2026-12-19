---
id: "dm2-quiz-02-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz Discrete Mathematics 2 - 02"
paper_slug: "dm2-quiz-02"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no exam paper is archived. The Problem section is recovered verbatim from the statement restated at the top of the solution file."
  - "Academic year and term are not printed in the file, so both are Unknown."
  - "The rubric labels the answer to part (b) as 'd.'."
---

## Problem

3. Selesaikan relasi rekurensi berikut dengan initial condition yang diberikan :

a. $A_n = 2A_{n-1}$ untuk $n \ge 1$, $A_0 = 3$

b. $A_n = (A_{n-2})/4$ untuk $n \ge 2$, $A_0 = 1$, $A_1 = 0$

## Hint

Unroll each recurrence until the initial condition appears, and treat the second one separately for even and odd indices.

## Solution

**(a)** Repeated substitution gives

$$A_n = 2A_{n-1} = 2^{2}A_{n-2} = \cdots = 2^{n}A_0 = 3 \cdot 2^{n}.$$

**(b)** The recurrence links terms two apart, so even and odd indices form independent subsequences. For $n = 2m$, $A_{2m} = A_0/4^{m} = (1/2)^{2m}$, and for $n = 2m+1$, $A_{2m+1} = A_1/4^{m} = 0$. The rubric's closed form $(1/2)^{n+1} - (-1/2)^{n+1}$ packages both cases: for even $n$ the two terms add to $(1/2)^{n}$, and for odd $n$ they cancel.

## Rubric Notes

Official answers, verbatim:

- 3. a. $A_n = 3 \cdot 2^n$
- d. $A_n = \left(\frac{1}{2}\right)^{n+1} - \left(-\frac{1}{2}\right)^{n+1}$

The rubric labels the answer to part (b) as "d.".
