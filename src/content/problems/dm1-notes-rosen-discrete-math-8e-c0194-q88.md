---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q88"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 88
question_label: "2.5 #40"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that if $S$ is a set, then there does not exist an onto function $f$ from $S$ to $\mathcal{P}(S)$, the power set of $S$. Conclude that $|S| < |\mathcal{P}(S)|$. This result is known as Cantor's theorem. [Hint: Suppose such a function $f$ existed. Let $T = \{s \in S \mid s \notin f(s)\}$ and show that no element $s$ can exist for which $f(s) = T$.]

## Hint

Diagonalize with $T = \{s : s \notin f(s)\}$. If $T = f(t)$, ask whether $t \in T$.

## Solution

Suppose, for contradiction, that $f: S \to \mathcal{P}(S)$ is onto. Define

$$
T = \{s \in S : s \notin f(s)\} \in \mathcal{P}(S).
$$

Since $f$ is onto, $T = f(t)$ for some $t \in S$.

- If $t \in T$, then by the definition of $T$, $t \notin f(t) = T$, a contradiction.
- If $t \notin T = f(t)$, then $t$ satisfies the defining condition of $T$, so $t \in T$, a contradiction.

Both cases are impossible, so no such onto function exists.

Now $s \mapsto \{s\}$ is a one-to-one function from $S$ to $\mathcal{P}(S)$, so $|S| \le |\mathcal{P}(S)|$. If $|S| = |\mathcal{P}(S)|$ there would be a one-to-one correspondence, in particular an onto function, which we just ruled out. Hence $|S| < |\mathcal{P}(S)|$.
