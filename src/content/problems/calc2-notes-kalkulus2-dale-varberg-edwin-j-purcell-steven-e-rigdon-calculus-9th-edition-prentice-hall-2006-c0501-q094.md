---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q094"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 54
question_label: "9.9 Exercise 54"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q094.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

If an object of rest mass $m_0$ has velocity $v$, then (according to the theory of relativity) its mass $m$ is given by $m = m_0/\sqrt{1-v^2/c^2}$, where $c$ is the velocity of light. Explain how physicists get the approximation

$$m \approx m_0+\frac{m_0}{2}\left(\frac{v}{c}\right)^2$$

## Hint

Use the binomial series $(1-u)^{-1/2}=1+\frac{u}{2}+\frac{3u^2}{8}+\cdots$ with $u=\frac{v^2}{c^2}$ and keep the first two terms.

## Solution

Write

$$m=m_0\left(1-\frac{v^2}{c^2}\right)^{-1/2}.$$

With $u=\frac{v^2}{c^2}$, the binomial series gives

$$(1-u)^{-1/2}=1+\frac{u}{2}+\frac{3u^2}{8}+\cdots$$

For velocities much smaller than the speed of light, $u\ll 1$, so the higher powers of $u$ are negligible and physicists keep only the linear term:

$$m\approx m_0\left(1+\frac{v^2}{2c^2}\right)=m_0+\frac{m_0}{2}\left(\frac{v}{c}\right)^2.$$

The neglected term is $\frac{3}{8}m_0(v/c)^4$, which is tiny unless $v$ is comparable to $c$.
