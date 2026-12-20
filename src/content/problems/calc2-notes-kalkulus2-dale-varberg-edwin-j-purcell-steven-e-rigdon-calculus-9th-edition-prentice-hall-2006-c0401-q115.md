---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 15
question_label: "7.3 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q115.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \sin^{4}\frac{w}{2} \cos^{2}\frac{w}{2} \, dw$$

## Hint

Put $v = w/2$, so $dw = 2\,dv$. Also use $\sin^{4}v\cos^{2}v = \sin^{4}v-\sin^{6}v$.

## Solution

Put $v = w/2$, $dw = 2\,dv$. Since $\cos^{2}v = 1-\sin^{2}v$,

$$\int \sin^{4}v\cos^{2}v\,dv = \int (\sin^{4}v-\sin^{6}v)\,dv.$$

Using $\int \sin^{4}v\,dv = \dfrac{3v}{8}-\dfrac{\sin 2v}{4}+\dfrac{\sin 4v}{32}$ and $\int \sin^{6}v\,dv = \dfrac{5v}{16}-\dfrac{15\sin 2v}{64}+\dfrac{3\sin 4v}{64}-\dfrac{\sin 6v}{192}$,

$$\int (\sin^{4}v-\sin^{6}v)\,dv = \frac{v}{16}-\frac{\sin 2v}{64}-\frac{\sin 4v}{64}+\frac{\sin 6v}{192}.$$

Doubling and substituting $v = w/2$:

$$\boxed{\int \sin^{4}\frac{w}{2} \cos^{2}\frac{w}{2} \, dw = \frac{w}{16}-\frac{\sin w}{32}-\frac{\sin 2w}{32}+\frac{\sin 3w}{96}+C}$$
