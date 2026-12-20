---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q528
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 74
question_label: '74'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q528.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

74. Find formulas for $f^{-1}(x)$ for each of the following functions $f$, first indicating how you would restrict the domain so that $f$ has an inverse. For example, if $f(x) = 3\sin 2x$ and we restrict the domain to $-\pi/4 \le x \le \pi/4$, then $f^{-1}(x) = \frac{1}{2}\sin^{-1}(x/3)$.

(a) $f(x) = 3\cos 2x$   (b) $f(x) = 2\sin 3x$

(c) $f(x) = \frac{1}{2}\tan x$   (d) $f(x) = \sin\frac{1}{x}$

## Hint

Restrict each function to an interval on which it is one-to-one (cosine and sine to a half-period, tangent to $(-\pi/2,\pi/2)$), then solve $y = f(x)$ for $x$.

## Solution

(a) $f(x) = 3\cos 2x$. Restrict the domain to $\left[0, \frac{\pi}{2}\right]$, where $\cos 2x$ decreases from $1$ to $-1$ and $f$ is one-to-one with range $[-3,3]$. Solving $y = 3\cos 2x$ gives $\cos 2x = y/3$, hence
$$f^{-1}(x) = \frac{1}{2}\cos^{-1}\left(\frac{x}{3}\right), \qquad -3 \le x \le 3.$$

(b) $f(x) = 2\sin 3x$. Restrict the domain to $\left[-\frac{\pi}{6}, \frac{\pi}{6}\right]$, where $3x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and $\sin 3x$ is increasing. Then
$$f^{-1}(x) = \frac{1}{3}\sin^{-1}\left(\frac{x}{2}\right), \qquad -2 \le x \le 2.$$

(c) $f(x) = \frac{1}{2}\tan x$. Restrict the domain to $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, where $\tan x$ is increasing. Solving $y = \frac{1}{2}\tan x$ gives $\tan x = 2y$, hence
$$f^{-1}(x) = \tan^{-1}(2x), \qquad x \in \mathbb{R}.$$

(d) $f(x) = \sin\frac{1}{x}$. Restrict the domain to $x \ge \frac{2}{\pi}$, where $\frac{1}{x} \in \left(0, \frac{\pi}{2}\right]$ and $\sin\frac{1}{x}$ is increasing with range $(0,1]$. Solving $y = \sin\frac{1}{x}$ with $\frac{1}{x} \in \left(0, \frac{\pi}{2}\right]$ gives $\frac{1}{x} = \sin^{-1}y$, hence
$$f^{-1}(x) = \frac{1}{\sin^{-1}x}, \qquad 0 < x \le 1.$$
(The symmetric restriction $x \le -\frac{2}{\pi}$ gives $f^{-1}(x) = \frac{1}{\sin^{-1}x}$ on $-1 \le x < 0$.)
