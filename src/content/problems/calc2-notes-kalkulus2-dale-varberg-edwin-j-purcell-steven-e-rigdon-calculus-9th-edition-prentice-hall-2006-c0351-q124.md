---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q124
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

Solve the differential equation for Newton's Law of Cooling for an arbitrary $T_0$, $T_1$, and $k$, assuming that $T_0 > T_1$. Show that $\lim_{t\to\infty} T(t) = T_1$.

## Hint

Separate variables in $dT/dt = -k(T - T_1)$ and use $T(0) = T_0$.

## Solution

Newton's Law of Cooling is
$$\frac{dT}{dt} = -k(T - T_1), \qquad T(0) = T_0, \qquad k > 0.$$
Separating,
$$\frac{dT}{T - T_1} = -k\,dt.$$
Because $T_0 > T_1$ and the temperature decreases toward $T_1$, we have $T - T_1 > 0$, so integrating gives
$$\ln(T - T_1) = -kt + C \implies T - T_1 = Ce^{-kt}.$$
The initial condition gives $C = T_0 - T_1$, hence
$$T(t) = T_1 + (T_0 - T_1)e^{-kt}.$$
Since $k > 0$, $e^{-kt} \to 0$ as $t \to \infty$, and therefore
$$\lim_{t\to\infty} T(t) = T_1.$$
