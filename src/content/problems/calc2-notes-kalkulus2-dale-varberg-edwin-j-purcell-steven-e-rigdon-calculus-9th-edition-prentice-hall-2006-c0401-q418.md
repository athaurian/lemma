---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q418"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 18
question_label: "7.6 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q418.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{\sqrt{16-3t^2}}{t}\,dt$

(b) $\int \frac{\sqrt{16-3t^6}}{t}\,dt$

## Hint

For (a) use the entry $\int \frac{\sqrt{a^2-u^2}}{u}\,du = \sqrt{a^2-u^2} - a\ln\left|\frac{a+\sqrt{a^2-u^2}}{u}\right| + C$ with $a = 4$ and $u = \sqrt{3}\,t$. For (b) substitute $u = t^3$.

## Solution

(a) Let $u = \sqrt{3}\,t$. Then $du = \sqrt{3}\,dt$ and $\frac{dt}{t} = \frac{du}{u}$, so with $a = 4$ the table gives

$$\int \frac{\sqrt{16-3t^2}}{t}\,dt = \int \frac{\sqrt{16-u^2}}{u}\,du = \sqrt{16-u^2} - 4\ln\left|\frac{4+\sqrt{16-u^2}}{u}\right| + C.$$

Returning to $t$,

$$\text{(a)} = \boxed{\sqrt{16-3t^2} - 4\ln\left|\frac{4+\sqrt{16-3t^2}}{\sqrt{3}\,t}\right| + C}$$

(b) Let $u = t^3$. Then $du = 3t^2\,dt$ and $dt = \frac{du}{3t^2} = \frac{du}{3u^{2/3}}$, while $\frac{1}{t} = u^{-1/3}$. Hence

$$\int \frac{\sqrt{16-3t^6}}{t}\,dt = \frac{1}{3}\int \frac{\sqrt{16-3u^2}}{u}\,du,$$

which is one third of the integral in (a). With $u = t^3$ and $|u| = |t|^3$,

$$\text{(b)} = \boxed{\frac{1}{3}\sqrt{16-3t^6} - \frac{4}{3}\ln\left|\frac{4+\sqrt{16-3t^6}}{t^3}\right| + C}$$
