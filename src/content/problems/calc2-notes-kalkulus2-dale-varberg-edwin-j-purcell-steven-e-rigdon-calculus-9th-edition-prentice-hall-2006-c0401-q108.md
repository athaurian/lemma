---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q108"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 8
question_label: "7.3 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q108.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int (\sin^{3} 2t)^{2}\sqrt{\cos 2t} \, dt$$

## Hint

Since $(\sin^{3}2t)^{2} = \sin^{6}2t$, put $u = \cos 2t$ and then $v = u^{2}$ to reduce the integral to an incomplete beta integral.

## Solution

Since $(\sin^{3}2t)^{2} = \sin^{6}2t$, put $u = \cos 2t$, $du = -2\sin 2t\,dt$. On an interval where $\sin 2t \ge 0$, $\sin 2t = \sqrt{1-u^{2}}$, so

$$\int \sin^{6}2t\sqrt{\cos 2t}\,dt = -\frac{1}{2}\int (1-u^{2})^{3}u^{1/2}(1-u^{2})^{-1/2}\,du = -\frac{1}{2}\int (1-u^{2})^{5/2}u^{1/2}\,du.$$

Now put $v = u^{2} = \cos^{2}2t$, $dv = 2u\,du$:

$$-\frac{1}{2}\int (1-v)^{5/2}\frac{v^{1/4}}{2\sqrt{v}}\,dv = -\frac{1}{4}\int v^{-1/4}(1-v)^{5/2}\,dv.$$

The last integral is an incomplete beta integral with parameters $a-1 = -\frac{1}{4}$ and $b-1 = \frac{5}{2}$:

$$\boxed{\int (\sin^{3} 2t)^{2}\sqrt{\cos 2t} \, dt = -\frac{1}{4}B_{\cos^{2}2t}\left(\frac{3}{4},\frac{7}{2}\right)+C}$$

where $B_{v}(a,b) = \int_{0}^{v} s^{a-1}(1-s)^{b-1}\,ds$. The integrand as printed has no elementary antiderivative.
