---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q051"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 51
question_label: "12.6 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q051.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

15. If $w=u^{2}-u\tan v$, $u=x$, and $v=\pi x$, find
$$\left.\frac{dw}{dx}\right|_{x=1/4}$$

## Hint

Here $u$ and $v$ are functions of $x$ alone, so $dw/dx=(2u-\tan v)u'-(u\sec^{2}v)v'$.

## Solution

With $u=x$ and $v=\pi x$,
$$\frac{dw}{dx}=(2u-\tan v)\cdot 1-(u\sec^{2}v)\cdot\pi=2u-\tan v-\pi u\sec^{2}v.$$
At $x=1/4$: $u=1/4$, $v=\pi/4$, $\tan v=1$, and $\sec^{2}v=2$, so
$$\left.\frac{dw}{dx}\right|_{x=1/4}=\left(\frac{1}{2}-1\right)-\pi\cdot\frac{1}{4}\cdot 2=-\frac{1}{2}-\frac{\pi}{2}=-\frac{1+\pi}{2}.$$