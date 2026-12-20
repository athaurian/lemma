---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q263"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-sample-test"
question_number: 17
question_label: "Sample Test Problem 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q263.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose the switch of the circuit in Figure 1 is closed at $t = 0$. Find $I$ as a function of time if $C$ is initially uncharged. (The current at $t = 0$ will equal zero, since current through an inductance cannot change instantaneously.)

## Hint

Figure 1 has $R = 2\,\Omega$, $L = 1$ H, $C = \frac{1}{2}$ F, $E = 1$ V. Solve $LQ'' + RQ' + Q/C = E$.

## Solution

With $R = 2$, $L = 1$, $C = 1/2$, $E = 1$,
$$Q'' + 2Q' + 2Q = 1, \qquad Q(0) = 0, \quad I(0) = Q'(0) = 0.$$
The solution is $Q = \frac{1}{2} - \frac{1}{2}e^{-t}(\cos t + \sin t)$, so
$$I = Q' = e^{-t}\sin t\text{ A}.$$
