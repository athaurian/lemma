---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q232"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 14
question_label: "15.3 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q232.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that an undamped spring is subjected to an external periodic force so that its differential equation has the form
$$\frac{d^2y}{dt^2} + B^2y = c\sin At, \quad c > 0$$
(a) Show that the equation of motion for $A \ne B$ is
$$y = C_1\cos Bt + C_2\sin Bt + \frac{c}{B^2 - A^2}\sin At$$
(b) Solve the differential equation when $A = B$ (the resonance case).
(c) What happens to the amplitude of the motion in part (b) when $t \to \infty$?

## Hint

Substitute $y_p = K\sin At$ for (a) and $y_p = t(K\cos Bt + D\sin Bt)$ for (b).

## Solution

(a) Try $y_p = K\sin At$. Then $y_p'' + B^2y_p = (B^2 - A^2)K\sin At$, so $K = \frac{c}{B^2 - A^2}$, and the general solution is
$$y = C_1\cos Bt + C_2\sin Bt + \frac{c}{B^2 - A^2}\sin At.$$

(b) When $A = B$, try $y_p = t(K\cos Bt + D\sin Bt)$. Then
$$y_p'' + B^2y_p = 2B(D\cos Bt - K\sin Bt) = c\sin Bt,$$
so $D = 0$ and $K = -\frac{c}{2B}$, giving
$$y = C_1\cos Bt + C_2\sin Bt - \frac{c}{2B}t\cos Bt.$$

(c) The amplitude grows without bound as $t \to \infty$: the term $\frac{c}{2B}t\cos Bt$ has amplitude proportional to $t$. This is resonance.
