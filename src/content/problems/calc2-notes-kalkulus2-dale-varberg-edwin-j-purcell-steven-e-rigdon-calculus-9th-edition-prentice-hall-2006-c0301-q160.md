---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

The time in minutes that it takes a worker to complete a task is a random variable with PDF $f(x) = k(2 - |x - 2|)$, $0 \le x \le 4$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) What is the probability that it takes more than 3 minutes to complete the task?

(c) Find the expected value of the time to complete the task.

(d) Find the CDF $F(x)$.

(e) Let $Y$ denote the time in seconds required to complete the task. What is the CDF of $Y$? *Hint:* $P(Y \le y) = P(60X \le y)$.

## Hint

On $[0,4]$ the graph of $2 - |x - 2|$ is a triangle with base 4 and height 2, and its area gives $k$. The density is symmetric about $x = 2$, and for (e) you convert seconds to minutes with $Y = 60X$.

## Solution

(a) The graph of $2 - |x - 2|$ on $[0, 4]$ is a triangle with base 4 and height 2, whose area is $\frac{1}{2}(4)(2) = 4$. Since a PDF must integrate to 1, $k \cdot 4 = 1$ and $k = \frac{1}{4}$.

(b) For $3 \le x \le 4$ we have $|x - 2| = x - 2$, so $f(x) = \frac{1}{4}(4 - x)$ and
$$P(X > 3) = \int_3^4 \frac{4 - x}{4}\,dx = \frac{1}{4}\left[4x - \frac{x^2}{2}\right]_3^4 = \frac{1}{4}\left(8 - \frac{15}{2}\right) = \frac{1}{8}.$$

(c) The density is symmetric about 2, so $E(X) = 2$. Directly,
$$E(X) = \int_0^4 x\cdot\frac{1}{4}(2 - |x - 2|)\,dx = 2.$$

(d) For $0 \le x \le 2$, $2 - |t - 2| = t$ and
$$F(x) = \int_0^x \frac{t}{4}\,dt = \frac{x^2}{8}.$$
For $2 \le x \le 4$, using $F(2) = \frac{1}{2}$,
$$F(x) = \frac{1}{2} + \int_2^x \frac{4 - t}{4}\,dt = \frac{1}{2} + \frac{1}{4}\left[4t - \frac{t^2}{2}\right]_2^x = -\frac{x^2}{8} + x - 1.$$
Thus
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2}{8}, & 0 \le x \le 2 \\ -\frac{x^2}{8} + x - 1, & 2 \le x \le 4 \\ 1, & x > 4 \end{cases}$$

(e) Since $Y = 60X$, for $y$ between 0 and 240,
$$G(y) = P(Y \le y) = P(60X \le y) = P\left(X \le \frac{y}{60}\right) = F\left(\frac{y}{60}\right).$$
Using (d), for $0 \le y \le 120$,
$$G(y) = \frac{(y/60)^2}{8} = \frac{y^2}{28800},$$
and for $120 \le y \le 240$,
$$G(y) = -\frac{(y/60)^2}{8} + \frac{y}{60} - 1 = -\frac{y^2}{28800} + \frac{y}{60} - 1.$$
Also $G(y) = 0$ for $y < 0$ and $G(y) = 1$ for $y > 240$.

$$\boxed{(a)\ k = \frac{1}{4} \qquad (b)\ \frac{1}{8} \qquad (c)\ 2 \qquad (d)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2}{8}, & 0 \le x \le 2 \\ -\frac{x^2}{8} + x - 1, & 2 \le x \le 4 \\ 1, & x > 4 \end{cases}}$$
For (e): $G(y) = \frac{y^2}{28800}$ for $0 \le y \le 120$, $G(y) = -\frac{y^2}{28800} + \frac{y}{60} - 1$ for $120 \le y \le 240$, with $G(y) = 0$ below 0 and $G(y) = 1$ above 240.
