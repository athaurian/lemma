---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q709"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 9
question_label: "8.1 Exercise 9"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q709.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-24, find the indicated limit. Make sure that you have an indeterminate form before you apply l'Hôpital's Rule.

$$\lim_{x\to \pi/2}\frac{\ln(\sin x)^3}{\frac{1}{2}\pi-x}$$

## Hint

At $x=\pi/2$, $\ln(\sin x)^3\to 0$ and $\frac{1}{2}\pi-x\to 0$. Apply l'Hôpital's Rule, remembering the chain rule.

## Solution

Read the numerator as $[\ln(\sin x)]^3$. As $x\to\pi/2$, $\sin x\to 1$, so $\ln(\sin x)\to 0$ and the form is $0/0$. By l'Hôpital's Rule, with $\frac{d}{dx}[\ln(\sin x)]^3=3[\ln(\sin x)]^2\cdot\frac{\cos x}{\sin x}$ and $\frac{d}{dx}\left(\frac{1}{2}\pi-x\right)=-1$,

$$\lim_{x\to \pi/2}\frac{[\ln(\sin x)]^3}{\frac{1}{2}\pi-x}=\lim_{x\to \pi/2}\left(-3[\ln(\sin x)]^2\cot x\right)=-3\cdot 0^2\cdot 0=0.$$

If the cube is read as applying to $\sin x$ instead, then $\ln(\sin x)^3=3\ln(\sin x)$ and the same limit, $\lim -3\cot x=0$, results.

$$\boxed{0}$$