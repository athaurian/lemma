---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 12
question_label: "15.3 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

Using Figure 7, find the current as a function of time if the capacitor is initially uncharged and $S$ is closed at $t = 0$. Hint: The current at $t = 0$ will equal $0$, since the current through an inductance cannot change instantaneously.

## Hint

Figure 7 has $E = 20$ V, $L = 10^{-2}$ H, $C = 10^{-7}$ F. Solve $LQ'' + Q/C = E$ with $Q(0) = Q'(0) = 0$.

## Solution

With $E = 20$, $L = 10^{-2}$, $C = 10^{-7}$, and $\omega^2 = 1/(LC) = 10^9$,
$$Q'' + 10^9Q = 2000, \qquad Q(0) = 0, \quad Q'(0) = 0.$$
The particular solution is $Q_p = CE = 2\times 10^{-6}$, so
$$Q = 2\times 10^{-6}\left(1 - \cos\left(10^4\sqrt{10}\,t\right)\right).$$
Differentiating,
$$I = 2\times 10^{-6}\cdot 10^4\sqrt{10}\sin\left(10^4\sqrt{10}\,t\right) = \frac{\sqrt{10}}{50}\sin\left(10^4\sqrt{10}\,t\right) \approx 0.0632\sin\left(31623\,t\right)\text{ A}.$$
