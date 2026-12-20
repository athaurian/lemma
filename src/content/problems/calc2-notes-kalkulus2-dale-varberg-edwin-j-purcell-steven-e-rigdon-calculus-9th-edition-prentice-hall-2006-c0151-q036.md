---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q036
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q036.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

Einstein's Special Theory of Relativity says that an object's mass $m$ is related to its velocity $v$ by the formula

$$m = \frac{m_0}{\sqrt{1 - v^2/c^2}} = m_0\left(1 - \frac{v^2}{c^2}\right)^{-1/2}.$$

Here $m_0$ is the rest mass and $c$ is the speed of light. Use differentials to determine the percent increase in mass of an object when its velocity increases from $0.9c$ to $0.92c$.

## Hint

Differentiate $m$ at $v = 0.9c$ with $dv = 0.02c$, then compute $dm/m$ as a percentage.

## Solution

Set $u = 1 - v^2/c^2$. Then $m = m_0u^{-1/2}$ and

$$dm = m_0\left(-\frac{1}{2}\right)u^{-3/2}\left(-\frac{2v}{c^2}\right)dv = \frac{m_0 v}{c^2}\left(1 - \frac{v^2}{c^2}\right)^{-3/2}dv.$$

At $v = 0.9c$ and $dv = 0.02c$,

$$dm = m_0(0.9)(0.02)(1 - 0.81)^{-3/2} = 0.018(0.19)^{-3/2}m_0 \approx 0.2173m_0.$$

Also $m(0.9c) = m_0(0.19)^{-1/2} \approx 2.2942m_0$, so the percent increase is

$$\frac{dm}{m}(100) = \frac{0.018}{0.19}(100) = \frac{180}{19} \approx \boxed{9.47\%}.$$
