---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q727"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "8.1 Exercise 27"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q727.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

For Figure 2, compute the following limits.

(a) $$\lim_{t\to 0^+}\frac{\text{area of triangle }ABC}{\text{area of curved region }ABC}$$

(b) $$\lim_{t\to 0^+}\frac{\text{area of curved region }BCD}{\text{area of curved region }ABC}$$

![Unit circle with angle t, right triangle ABC, and the curved regions ABC and BCD](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q727-fig1.svg)

## Hint

Express each area in terms of $t$ using triangles and circular sectors of the unit circle, then apply l'Hôpital's Rule.

## Solution

Let the unit circle be centered at $O$, and let

$$C=(\cos t,\sin t),\qquad B=(\cos t,0),\qquad A=(1,0).$$

The point $D$ lies on $OC$ where that radius meets the circle of radius $OB=\cos t$, so $D=(\cos^2t,\ \sin t\cos t)$.

The curved region $ABC$ is the circular sector $OAC$ minus the triangle $OBC$, and the curved region $BCD$ is the triangle $OBC$ minus the circular sector $OBD$. Hence

$$[\text{curved }ABC]=\frac{t}{2}-\frac{1}{2}\sin t\cos t,\qquad [\text{curved }BCD]=\frac{1}{2}\sin t\cos t-\frac{t}{2}\cos^2t,$$

and

$$[\triangle ABC]=\frac{1}{2}(1-\cos t)\sin t.$$

(a) The limit is of type $0/0$. Multiplying numerator and denominator by $4$,

$$\lim_{t\to 0^+}\frac{\frac{1}{2}(1-\cos t)\sin t}{\frac{t}{2}-\frac{1}{4}\sin 2t}=\lim_{t\to 0^+}\frac{2(1-\cos t)\sin t}{2t-\sin 2t}.$$

By l'Hôpital's Rule,

$$=\lim_{t\to 0^+}\frac{2\left[\sin^2t+(1-\cos t)\cos t\right]}{2-2\cos 2t}=\lim_{t\to 0^+}\frac{1+\cos t-2\cos^2t}{1-\cos 2t}.$$

The form is still $0/0$, so apply the rule again:

$$=\lim_{t\to 0^+}\frac{\sin t\,(4\cos t-1)}{2\sin 2t}=\left(\frac{4-1}{2}\right)\lim_{t\to 0^+}\frac{\sin t}{\sin 2t}=\frac{3}{2}\cdot\frac{1}{2}=\frac{3}{4}.$$

(b) Again the form is $0/0$. The ratio equals

$$\lim_{t\to 0^+}\frac{\frac{1}{2}\cos t\,(\sin t-t\cos t)}{\frac{1}{2}t-\frac{1}{4}\sin 2t}=\lim_{t\to 0^+}\frac{2\cos t\,(\sin t-t\cos t)}{2t-\sin 2t}.$$

By l'Hôpital's Rule,

$$=\lim_{t\to 0^+}\frac{-2\sin^2t+2t\sin 2t}{2-2\cos 2t}=\lim_{t\to 0^+}\frac{-\sin^2t+t\sin 2t}{1-\cos 2t}.$$

The form is still $0/0$, so apply the rule again:

$$=\lim_{t\to 0^+}\frac{2t\cos 2t}{2\sin 2t}=\lim_{t\to 0^+}\frac{\cos 2t}{2}\cdot\frac{2t}{\sin 2t}=\frac{1}{2}.$$

$$\boxed{(a)\ \frac{3}{4}\qquad (b)\ \frac{1}{2}}$$