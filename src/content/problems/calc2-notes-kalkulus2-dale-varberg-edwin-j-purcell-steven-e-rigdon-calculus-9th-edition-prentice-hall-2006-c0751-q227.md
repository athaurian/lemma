---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q227"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 9
question_label: "15.3 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q227.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

Using Figure 5, find the charge $Q$ on the capacitor as a function of time if $S$ is closed at $t = 0$. Assume that the capacitor is initially uncharged.

## Hint

Figure 5 has $R = 10^6\,\Omega$, $C = 10^{-6}$ F, $E = 1$ V. For an $RC$ circuit, $R\frac{dQ}{dt} + \frac{Q}{C} = E$.

## Solution

With $R = 10^6\,\Omega$, $C = 10^{-6}$ F, $E = 1$ V, and $Q(0) = 0$,
$$10^6\frac{dQ}{dt} + 10^6Q = 1, \qquad \frac{dQ}{dt} + Q = 10^{-6}.$$
The solution is
$$Q(t) = 10^{-6}\left(1 - e^{-t}\right)\text{ C}.$$
