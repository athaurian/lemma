---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 13
question_label: "15.3 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

Using Figure 8, find the steady-state current as a function of time; that is, find a formula for $I$ that is valid when $t$ is very large ($t \to \infty$).

## Hint

Figure 8 has $R = 1000\,\Omega$, $L = 3.5$ H, $C = 2\times 10^{-6}$ F, $E = 120\sin 377t$. Use the impedance $Z = R + i(\omega L - 1/(\omega C))$.

## Solution

The impedance at $\omega = 377$ is
$$Z = R + i\left(\omega L - \frac{1}{\omega C}\right) = 1000 + i\left(1319.5 - 1326.3\right) \approx 1000 - 6.8i,$$
so $|Z| \approx 1000.02$ and $\tan\varphi = \left(\omega L - \frac{1}{\omega C}\right)/R \approx -0.0068$. The steady-state current is
$$I(t) = \frac{120}{|Z|}\sin(377t - \varphi) \approx 0.12\sin\left(377t + 0.0068\right)\text{ A}.$$
Because the reactance nearly cancels, the current is almost in phase with the voltage.
