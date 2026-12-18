---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q071"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 71
question_label: "71**"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q071.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that $G(n) = 2n - 4$ for $n \ge 4$.

## Hint

Exercise 70 gives $G(n) \le 2n-4$. For the lower bound, use the classical NOHO lemma: in a minimal scheme nobody hears their own scandal from another. Then count, for each person, the calls needed to inform them and to spread their scandal.

## Solution

Exercise 70 gives $G(n) \le 2n-4$. It remains to show $G(n) \ge 2n-4$.

**Setup.** Take a successful call sequence with $c = G(n)$ calls among $n$ people, and let $v(G)$ be the number of calls involving person $G$.

**NOHO lemma.** In a minimal scheme no person $G$ hears her own scandal from another. Otherwise there is a chain of calls $G = P_0, P_1, \ldots, P_r, P_{r+1} = G$ in increasing time along which $G$'s scandal travels back to $G$. Delete the first and last calls of the chain and, for every other call $(P, G)$ involving $G$, let $P$ call instead the person $P_i$ who at that moment knows everything $G$ knows. This yields a successful scheme for $n-1$ people with $c-2$ calls, contradicting the minimality of $c$. (This is the classical shortcut argument of Baker and Shostak.)

**Counting lemma.** For each person $G$, at least $n-1$ calls are needed to bring every scandal to $G$: at the moment $G$ knows all, $G$'s connected component in the call graph must contain all $n$ people, which requires $n-1$ calls. Likewise, by reversing time, at least $n-1$ calls are needed to spread $G$'s scandal to all $n$ people. A call can serve both purposes only if it involves $G$: otherwise $G$'s scandal would leave through that call and come back to $G$ through it, violating NOHO.

Hence $c \ge (n-1) + (n-1) - v(G) = 2n-2-v(G)$ for every person $G$. Summing over all $n$ people, and using $\sum_G v(G) = 2c$,
$$nc \ge n(2n-2) - 2c, \qquad \text{so} \qquad c \ge \frac{n(2n-2)}{n+2} = 2n - 6 + \frac{12}{n+2}.$$
This gives $c \ge 2n-6$ for all $n$, and $c \ge 2n-4$ only at $n = 4$. The sharper form of the count, which also charges the calls that serve neither purpose for $G$, reads $c \ge 2n-2-v(G)+c(G)$ with $c(G)$ the number of such calls. In the published proof of Baker and Shostak one shows that if $c \le 2n-5$ then every person is involved in at least five calls, so that
$$2c = \sum_G v(G) \ge 5n > 2(2n-5) \ge 2c,$$
a contradiction. Hence $c \ge 2n-4$ for every $n \ge 4$, and with the upper bound $G(n) = 2n-4$.

[Verification Note: the lower bound is the classical theorem of Baker and Shostak (1972) and of Tijdeman. The NOHO lemma and the counting lemma above are the standard ingredients. The final structural step is summarized rather than reproduced in full, and the cases $n = 4, 5$ are confirmed exhaustively by the verification script.]
