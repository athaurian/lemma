---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q264"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-preview"
question_number: 264
question_label: "Review & Preview 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q264.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 683)"
rubric_files: []
has_diagram: false
---

## Problem

$\displaystyle\int_{0}^{\pi/2}\cos^{4}\theta\,d\theta$

## Hint

Reduce with $\cos^{4}\theta=\left(\frac{1+\cos 2\theta}{2}\right)^{2}$, or use the Wallis product $\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}$.

## Solution

$$\cos^{4}\theta=\left(\frac{1+\cos 2\theta}{2}\right)^{2}=\frac{1}{4}\left(1+2\cos 2\theta+\frac{1+\cos 4\theta}{2}\right).$$
Integrating from $0$ to $\pi/2$, the cosine terms integrate to zero over whole periods, leaving
$$\int_{0}^{\pi/2}\cos^{4}\theta\,d\theta=\frac{1}{4}\left(\frac{\pi}{2}+\frac{\pi}{4}\right)=\frac{3\pi}{16}.$$
