---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q424"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 24
question_label: "7.6 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q424.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{dz}{z\sqrt{5-4z}}$

(b) $\int \frac{\sin x}{\cos x\sqrt{5-4\cos x}}\,dx$

## Hint

Use $\int \frac{du}{u\sqrt{a+bu}} = \frac{1}{\sqrt{a}}\ln\left|\frac{\sqrt{a+bu}-\sqrt{a}}{\sqrt{a+bu}+\sqrt{a}}\right| + C$ with $a = 5$, $b = -4$. For (b) substitute $u = \cos x$.

## Solution

(a) With $u = z$, $a = 5$ and $b = -4$, the table gives

$$\text{(a)} = \boxed{\frac{1}{\sqrt{5}}\ln\left|\frac{\sqrt{5-4z}-\sqrt{5}}{\sqrt{5-4z}+\sqrt{5}}\right| + C}$$

(b) Let $u = \cos x$, so $du = -\sin x\,dx$. Then

$$\int \frac{\sin x}{\cos x\sqrt{5-4\cos x}}\,dx = -\int \frac{du}{u\sqrt{5-4u}} = -\frac{1}{\sqrt{5}}\ln\left|\frac{\sqrt{5-4\cos x}-\sqrt{5}}{\sqrt{5-4\cos x}+\sqrt{5}}\right| + C,$$

that is,

$$\text{(b)} = \boxed{\frac{1}{\sqrt{5}}\ln\left|\frac{\sqrt{5-4\cos x}+\sqrt{5}}{\sqrt{5-4\cos x}-\sqrt{5}}\right| + C}$$
