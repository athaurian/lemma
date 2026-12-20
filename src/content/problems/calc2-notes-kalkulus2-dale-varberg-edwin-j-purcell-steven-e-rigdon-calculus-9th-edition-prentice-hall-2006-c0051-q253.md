---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q253"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q253.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

Find each of the following limits or indicate that it does not exist even in the infinite sense.
(a) $\lim_{x\to\infty}\sin x$ (b) $\lim_{x\to\infty}\sin \dfrac{1}{x}$
(c) $\lim_{x\to\infty}x\sin \dfrac{1}{x}$ (d) $\lim_{x\to\infty}x^{3/2}\sin \dfrac{1}{x}$
(e) $\lim_{x\to\infty}x^{-1/2}\sin x$ (f) $\lim_{x\to\infty}\sin\left(\dfrac{\pi}{6} + \dfrac{1}{x}\right)$
(g) $\lim_{x\to\infty}\sin\left(x + \dfrac{1}{x}\right)$ (h) $\lim_{x\to\infty}\left[\sin\left(x + \dfrac{1}{x}\right) - \sin x\right]$

## Hint

Use $\sin(1/x) \approx 1/x$ as $x\to\infty$, the difference identity for (h), and boundedness for (e). The limits in (a) and (g) oscillate.

## Solution

(a) Does not exist, since $\sin x$ oscillates between $-1$ and $1$.

(b) $0$, since $\sin(1/x) \to \sin 0 = 0$.

(c) $x\sin(1/x) = \dfrac{\sin(1/x)}{1/x} \to 1$.

(d) $x^{3/2}\sin(1/x) = x^{1/2}\cdot\dfrac{\sin(1/x)}{1/x} \to \infty$.

(e) $0$, since $|\sin x| \le 1$ and $x^{-1/2} \to 0$.

(f) $\sin\left(\dfrac{\pi}{6} + \dfrac{1}{x}\right) \to \sin\dfrac{\pi}{6} = \dfrac{1}{2}$.

(g) Does not exist, since $\sin\left(x + \dfrac{1}{x}\right)$ oscillates as $x\to\infty$.

(h) By the difference identity, $\sin\left(x + \dfrac{1}{x}\right) - \sin x = 2\cos\left(x + \dfrac{1}{2x}\right)\sin\dfrac{1}{2x}$, and $\left|2\cos\left(x + \dfrac{1}{2x}\right)\sin\dfrac{1}{2x}\right| \le 2\cdot\dfrac{1}{2x} = \dfrac{1}{x} \to 0$. The limit is $0$.
