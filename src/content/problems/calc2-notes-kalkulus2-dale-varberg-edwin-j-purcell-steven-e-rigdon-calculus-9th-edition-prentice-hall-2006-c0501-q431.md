---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q431"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 41
question_label: "10.4 Exercise 41"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q431.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

41. $x = 2e^t$, $y = 3e^{3t/2}$; $\ln 3 \le t \le 2\ln 3$

## Hint

Factor $e^{2t}$ out of the speed squared and substitute $u = e^t$. The limits become $u = 3$ and $u = 9$.

## Solution

Here
$$x' = 2e^t, \qquad y' = \frac{9}{2}e^{3t/2},$$
so
$$x'^2 + y'^2 = 4e^{2t} + \frac{81}{4}e^{3t} = e^{2t}\left(4 + \frac{81}{4}e^t\right),$$
and the speed is $e^t\sqrt{4 + \frac{81}{4}e^t}$. With $u = e^t$, $du = e^t\,dt$, the limits $t = \ln 3$ and $t = 2\ln 3$ become $u = 3$ and $u = 9$:
$$L = \int_3^9\sqrt{4 + \frac{81}{4}u}\,du = \frac{8}{243}\left[\left(4 + \frac{81}{4}u\right)^{3/2}\right]_3^9.$$
At $u = 9$ the bracket is $\left(\frac{745}{4}\right)^{3/2} = \frac{745\sqrt{745}}{8}$, and at $u = 3$ it is $\left(\frac{259}{4}\right)^{3/2} = \frac{259\sqrt{259}}{8}$. Hence
$$L = \frac{745\sqrt{745} - 259\sqrt{259}}{243}.$$
