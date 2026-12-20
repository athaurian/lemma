---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q433
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Let $f(x) = x\sin x$.

(a) Draw the graphs of $f(x)$ and $f'(x)$ on $[\pi, 6\pi]$.

(b) How many solutions does $f(x) = 0$ have on $[\pi, 6\pi]$? How many solutions does $f'(x) = 0$ have on this interval?

(c) What is wrong with the following conjecture? If $f$ and $f'$ are both continuous and differentiable on $[a, b]$, if $f(a) = f(b) = 0$, and if $f(x) = 0$ has exactly $n$ solutions on $[a, b]$, then $f'(x) = 0$ has exactly $n - 1$ solutions on $[a, b]$.

(d) Determine the maximum value of $|f(x) - f'(x)|$ on $[\pi, 6\pi]$.

## Hint

Here $f'(x) = \sin x + x\cos x$. Count zeros between consecutive multiples of $\pi$. For (c), look for a zero of $f$ where the graph touches the axis without crossing it.

## Solution

$$f'(x) = \sin x + x\cos x.$$

(a) On $[\pi, 6\pi]$ the graph of $f$ oscillates about the $x$-axis with amplitude $|x|$ growing from $\pi$ to $6\pi$, crossing the axis at each $x = k\pi$. The graph of $f'$ also oscillates with growing amplitude. At $x = k\pi$ it equals $k\pi(-1)^k$, and it swings between large positive and large negative values. It crosses the axis once in the second half of each interval between consecutive multiples of $\pi$. To sketch them, plot these zeros and these large values and join them with smooth curves.

(b) $f(x) = x\sin x = 0$ on $[\pi, 6\pi]$ exactly at $x = \pi$, $2\pi$, $3\pi$, $4\pi$, $5\pi$ and $6\pi$, which gives 6 solutions.

For $f'(x)$, first $f'(k\pi) = k\pi(-1)^k \ne 0$, and $\cos x = 0$ gives $f'(x) = \pm 1 \ne 0$. Where $\cos x \ne 0$, $f'(x) = 0$ is equivalent to $\tan x = -x$. On an interval $(k\pi, k\pi + \pi/2)$ with $k\pi \ge \pi$ we have $\tan x \ge 0$ while $-x < 0$, so $\tan x = -x$ has no solution there. On each interval $(k\pi + \pi/2, (k+1)\pi)$ the function $\tan x$ increases from $-\infty$ to $0$ while $-x$ decreases, so $\tan x = -x$ has exactly one solution. Five such intervals lie in $[\pi, 6\pi]$, so $f'(x) = 0$ has 5 solutions.

(c) The conjecture counts the solutions of $f(x) = 0$ without regard to multiplicity. A zero where the graph of $f$ touches the axis without crossing it is also a zero of $f'$, so $f'$ can have more zeros than $n - 1$. For example, $f(x) = \sin^2 x$ on $[0, 2\pi]$ satisfies $f(0) = f(2\pi) = 0$, and $f(x) = 0$ has exactly $n = 3$ solutions there, at $x = 0$, $x = \pi$ and $x = 2\pi$. But $f'(x) = \sin 2x$ has five zeros on that interval, at the multiples of $\pi/2$, instead of $n - 1 = 2$. The example in (b) happens to satisfy the conjecture, but a conjecture must be true in every case.

(d) On $[\pi, 6\pi]$,
$$f(x) - f'(x) = x\sin x - \sin x - x\cos x.$$
A computer or calculator scan of this function, checking every critical point and the endpoints, gives the maximum absolute value
$$|f(x) - f'(x)| \approx 24.93,$$
attained near $x \approx 18.15$, close to the right endpoint $6\pi \approx 18.85$. At the endpoints $|f(\pi) - f'(\pi)| = \pi \approx 3.14$ and $|f(6\pi) - f'(6\pi)| = 6\pi \approx 18.85$, both smaller.
