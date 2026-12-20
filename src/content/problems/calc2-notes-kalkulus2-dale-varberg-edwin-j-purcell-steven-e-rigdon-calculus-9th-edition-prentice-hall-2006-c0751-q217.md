---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps152"
question_number: 23
question_label: "15.2 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 792)"
rubric_files: []
has_diagram: false
---

## Problem

Let $L(y) = y'' + by' + cy = 0$ have solutions $u_1$ and $u_2$, and let $y_p = v_1u_1 + v_2u_2$. Show that
$$L(y_p) = v_1(u_1'' + bu_1' + cu_1) + v_2(u_2'' + bu_2' + cu_2) + b(v_1'u_1 + v_2'u_2) + (v_1'u_1 + v_2'u_2)' + (v_1'u_1' + v_2'u_2')$$
Thus, if the conditions of the method of variation of parameters hold,
$$L(y_p) = (v_1)(0) + (v_2)(0) + (b)(0) + 0 + k(x) = k(x)$$

## Hint

Differentiate $y_p = v_1u_1 + v_2u_2$ twice and collect the terms multiplying $v_1$, $v_2$, and their derivatives.

## Solution

Differentiate:
$$y_p' = v_1u_1' + v_2u_2' + v_1'u_1 + v_2'u_2,$$
$$y_p'' = v_1u_1'' + v_2u_2'' + 2v_1'u_1' + 2v_2'u_2' + v_1''u_1 + v_2''u_2.$$
Then
$$L(y_p) = y_p'' + by_p' + cy_p = v_1(u_1'' + bu_1' + cu_1) + v_2(u_2'' + bu_2' + cu_2) + b(v_1'u_1 + v_2'u_2) + (v_1''u_1 + v_2''u_2) + 2(v_1'u_1' + v_2'u_2').$$
Since $(v_1'u_1 + v_2'u_2)' = v_1''u_1 + v_2''u_2 + v_1'u_1' + v_2'u_2'$, this is
$$L(y_p) = v_1(\ldots) + v_2(\ldots) + b(v_1'u_1 + v_2'u_2) + (v_1'u_1 + v_2'u_2)' + (v_1'u_1' + v_2'u_2'),$$
as claimed. Since $u_1$ and $u_2$ solve the homogeneous equation, the first two parentheses vanish. The method imposes
$$v_1'u_1 + v_2'u_2 = 0, \qquad v_1'u_1' + v_2'u_2' = k(x),$$
so the remaining terms give $L(y_p) = (b)(0) + 0 + k(x) = k(x)$.
