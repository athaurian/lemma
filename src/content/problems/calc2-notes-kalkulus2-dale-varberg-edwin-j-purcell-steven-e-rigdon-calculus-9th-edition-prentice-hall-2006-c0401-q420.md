---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q420"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 20
question_label: "7.6 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q420.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int t^2\sqrt{3+5t^2}\,dt$

(b) $\int t^8\sqrt{3+5t^6}\,dt$

## Hint

For (a) integrate by parts with $u = t$ and $dv = t\sqrt{3+5t^2}\,dt$, reducing to $\int\sqrt{3+5t^2}\,dt$. For (b) substitute $u = t^3$.

## Solution

(a) Let $I = \int t^2\sqrt{3+5t^2}\,dt$. Integrate by parts with $u = t$ and $dv = t\sqrt{3+5t^2}\,dt$, so $du = dt$ and $v = \frac{1}{15}\left(3+5t^2\right)^{3/2}$:

$$I = \frac{t}{15}\left(3+5t^2\right)^{3/2} - \frac{1}{15}\int \left(3+5t^2\right)^{3/2}dt.$$

Writing $\left(3+5t^2\right)^{3/2} = \left(3+5t^2\right)\sqrt{3+5t^2}$ and using $I$ again,

$$\int \left(3+5t^2\right)^{3/2}dt = 3\int\sqrt{3+5t^2}\,dt + 5I,$$

so $\frac{4}{3}I = \frac{t}{15}\left(3+5t^2\right)^{3/2} - \frac{1}{5}\int\sqrt{3+5t^2}\,dt$, that is,

$$I = \frac{t}{20}\left(3+5t^2\right)^{3/2} - \frac{3}{20}\int\sqrt{3+5t^2}\,dt.$$

The table gives $\int\sqrt{3+5t^2}\,dt = \frac{t}{2}\sqrt{3+5t^2} + \frac{3}{2\sqrt{5}}\ln\left(\sqrt{5}\,t+\sqrt{3+5t^2}\right) + C$. Hence

$$I = \frac{t}{20}\left(3+5t^2\right)^{3/2} - \frac{3t}{40}\sqrt{3+5t^2} - \frac{9}{40\sqrt{5}}\ln\left(\sqrt{5}\,t+\sqrt{3+5t^2}\right) + C,$$

and combining the first two terms,

$$\text{(a)} = \boxed{\frac{t\left(10t^2+3\right)}{40}\sqrt{3+5t^2} - \frac{9}{40\sqrt{5}}\ln\left(\sqrt{5}\,t+\sqrt{3+5t^2}\right) + C}$$

(b) Let $u = t^3$, so $du = 3t^2\,dt$ and $t^8\,dt = t^6\cdot t^2\,dt = u^2\,\frac{du}{3}$. Then

$$\int t^8\sqrt{3+5t^6}\,dt = \frac{1}{3}\int u^2\sqrt{3+5u^2}\,du,$$

and by (a),

$$\text{(b)} = \boxed{\frac{t^3\left(10t^6+3\right)}{120}\sqrt{3+5t^6} - \frac{3}{40\sqrt{5}}\ln\left(\sqrt{5}\,t^3+\sqrt{3+5t^6}\right) + C}$$
