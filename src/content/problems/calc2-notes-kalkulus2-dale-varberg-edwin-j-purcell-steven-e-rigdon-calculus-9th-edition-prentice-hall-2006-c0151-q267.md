---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q267
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q267.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find the critical points and use the test of your choice to decide which critical points give a local maximum value and which give a local minimum value. What are these local maximum and minimum values?

$$r(s) = 3s + s^{2/5}$$

## Hint

$r'(s) = 3 + \tfrac{2}{5}s^{-3/5}$ vanishes at $s = -\left(\tfrac{2}{15}\right)^{5/3}$, and $s = 0$ is a second critical point where $r'$ is undefined.

## Solution

$$r'(s) = 3 + \frac{2}{5}s^{-3/5}.$$

$r'$ is undefined at $s = 0$, so $s = 0$ is a critical point (r(0) = 0 is defined). Setting $r'(s) = 0$:

$$s^{-3/5} = -\frac{15}{2} \;\Longrightarrow\; s^{3/5} = -\frac{2}{15} \;\Longrightarrow\; s = -\left(\frac{2}{15}\right)^{5/3} \approx -0.066.$$

Sign of $r'$: $r'(s) > 0$ for $s$ very negative, $r'(s) < 0$ between the two critical points (e.g. at $s = -0.01$), and $r'(s) > 0$ for $s > 0$. Hence:

- Local maximum at $s = -\left(\tfrac{2}{15}\right)^{5/3}$, with value

$$r = -3\left(\frac{2}{15}\right)^{5/3} + \left(\frac{2}{15}\right)^{2/3} = \frac{3}{5}\left(\frac{2}{15}\right)^{2/3} \approx 0.207.$$

- Local minimum at $s = 0$, with value $r(0) = 0$.
