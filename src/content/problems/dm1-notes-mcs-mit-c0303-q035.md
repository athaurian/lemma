---
id: "dm1-notes-mcs-mit-c0303-q035"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 35
question_label: "8.35"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 338-340 / book pp. 330-332)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 8.2
    source: md_01/refs/mcs_mit.pdf

---

## Problem

String procedures are one-argument procedures that apply to strings over the ASCII alphabet. If application of procedure $P$ to string $s$ results in a computation that eventually halts, we say that $P$ recognizes $s$. We define $\operatorname{lang}(P)$ to be the set of strings or language recognized by $P$:
$$
\operatorname{lang}(P) := \{s \in \text{ASCII}^{*} \mid P \text{ recognizes } s\}.
$$
A language is unrecognizable when it is not equal to $\operatorname{lang}(P)$ for any procedure $P$.

A string procedure declaration is a text $s \in \text{ASCII}^{*}$ that conforms to the grammatical rules for programs. The declaration defines a procedure $P_s$, which we can think of as the result of compiling $s$ into an executable object. If $s \in \text{ASCII}^{*}$ is not a grammatically well-formed procedure declaration, we arbitrarily define $P_s$ to be the string procedure that fails to halt when applied to any string. Now every string defines a string procedure, and every string procedure is $P_s$ for some $s \in \text{ASCII}^{*}$.

An easy diagonal argument in Section 8.2 showed that
$$
\text{No-halt} := \{s \mid P_s \text{ applied to } s \text{ does not halt}\} = \{s \mid s \notin \operatorname{lang}(P_s)\}
$$
is not recognizable.

It may seem pretty weird to apply a procedure to its own declaration. Are there any less weird examples of unrecognizable set? The answer is "many more." In this problem, we'll show three more:
$$
\text{No-halt-}\lambda := \{s \mid P_s \text{ applied to } \lambda \text{ does not halt}\} = \{s \mid \lambda \notin \operatorname{lang}(P_s)\};
$$
$$
\text{Finite-halt} := \{s \mid \operatorname{lang}(P_s) \text{ is finite}\};
$$
$$
\text{Always-halt} := \{s \mid \operatorname{lang}(P_s) = \text{ASCII}^{*}\}.
$$

Let's begin by showing how we could use a recognizer for No-halt-$\lambda$ to define a recognizer for No-halt. That is, we will "reduce" the weird problem of recognizing No-halt to the more understandable problem of recognizing No-halt-$\lambda$. Since there is no recognizer for No-halt, it follows that there can't be one for No-halt-$\lambda$ either.

Here's how this reduction would work: suppose we want to recognize when a given string $s$ is in No-halt. Revise $s$ to be the declaration of a slightly modified procedure $P_{s'}$ which behaves as follows:

> $P_{s'}$ applied to argument $t \in \text{ASCII}^{*}$, ignores $t$, and simulates $P_s$ applied to $s$.

So, if $P_s$ applied to $s$ halts, then $P_{s'}$ halts on every string it is applied to, and if $P_s$ applied to $s$ does not halt, then $P_{s'}$ does not halt on any string it is applied to. That is,
$$
\begin{aligned}
s \in \text{No-halt} &\text{ IMPLIES } \operatorname{lang}(P_{s'}) = \emptyset \\
&\text{ IMPLIES } \lambda \notin \operatorname{lang}(P_{s'}) \\
&\text{ IMPLIES } s' \in \text{No-halt-}\lambda; \\
s \notin \text{No-halt} &\text{ IMPLIES } \operatorname{lang}(P_{s'}) = \text{ASCII}^{*} \\
&\text{ IMPLIES } \lambda \in \operatorname{lang}(P_{s'}) \\
&\text{ IMPLIES } s' \notin \text{No-halt-}\lambda.
\end{aligned}
$$
In short,
$$
s \in \text{No-halt} \text{ IFF } s' \in \text{No-halt-}\lambda.
$$
So to recognize when $s \in$ No-halt all you need to do is recognize when $s' \in$ No-halt-$\lambda$. As already noted above (but we know that remark got by several students, so we're repeating the explanation), this means that if No-halt-$\lambda$ was recognizable, then No-halt would be as well. Since we know that No-halt is unrecognizable, then No-halt-$\lambda$ must also be unrecognizable, as claimed.

(a) Conclude that Finite-halt is unrecognizable.

Hint: Same $s'$.

Next, let's see how a reduction of No-halt to Always-halt would work. Suppose we want to recognize when a given string $s$ is in No-halt. Revise $s$ to be the declaration of a slightly modified procedure $P_{s''}$ which behaves as follows:

> When $P_{s''}$ is applied to argument $t \in \text{ASCII}^{*}$, it simulates $P_s$ applied to $s$ for up to $|t|$ "steps" (executions of individual machine instructions). If $P_s$ applied to $s$ has not halted in $|t|$ steps, then the application of $P_{s''}$ to $t$ halts. If $P_s$ applied to $s$ has halted within $|t|$ steps, then the application of $P_{s''}$ to $t$ runs forever.

(b) Conclude that Always-halt is unrecognizable.

Hint: Explain why
$$
s \in \text{No-halt} \text{ IFF } s'' \in \text{Always-halt}.
$$

(c) Explain why Finite-halt is unrecognizable.

Hint: Same $s''$.

Note that it's easy to recognize when $P_s$ does halt on $s$: just simulate the application of $P_s$ to $s$ until it halts. This shows that $\overline{\text{No-halt}}$ is recognizable. We've just concluded that Finite-halt is nastier: neither it nor its complement is recognizable.

## Hint

For each reduction, relate the behavior of $P_{s'}$ or $P_{s''}$ to whether $P_s$ halts on $s$. A recognizer for the target set would then decide No-halt, which is impossible.

## Solution

(a) With the same $s'$ as above, we have two cases.

- If $s \in$ No-halt, then $\operatorname{lang}(P_{s'}) = \emptyset$, which is finite, so $s' \in$ Finite-halt.
- If $s \notin$ No-halt, then $\operatorname{lang}(P_{s'}) = \text{ASCII}^{*}$, which is infinite, so $s' \notin$ Finite-halt.

So $s \in \text{No-halt} \iff s' \in \text{Finite-halt}$. If Finite-halt were recognizable, then No-halt would be recognizable by mapping $s$ to $s'$ and running the recognizer. No-halt is not recognizable, so Finite-halt is not recognizable either.

(b) We show $s \in \text{No-halt} \iff s'' \in \text{Always-halt}$.

- If $s \in$ No-halt, then $P_s$ applied to $s$ never halts. For every $t$, the procedure $P_{s''}$ simulates for $|t|$ steps without seeing a halt, so $P_{s''}$ halts on $t$. Hence $\operatorname{lang}(P_{s''}) = \text{ASCII}^{*}$ and $s'' \in$ Always-halt.
- If $s \notin$ No-halt, then $P_s$ applied to $s$ halts after some finite number $H$ of steps. For any $t$ with $|t| \ge H$, the procedure $P_{s''}$ sees the halt within $|t|$ steps and runs forever, so $t \notin \operatorname{lang}(P_{s''})$. Hence $\operatorname{lang}(P_{s''}) \ne \text{ASCII}^{*}$ and $s'' \notin$ Always-halt.

If Always-halt were recognizable, then No-halt would be recognizable by mapping $s$ to $s''$, a contradiction. So Always-halt is unrecognizable.

(c) Use $s''$ again. If $s \in$ No-halt, then $\operatorname{lang}(P_{s''}) = \text{ASCII}^{*}$ is infinite, so $s'' \notin$ Finite-halt. If $s \notin$ No-halt, then $P_{s''}$ halts only on arguments $t$ with $|t| < H$, a finite set, so $\operatorname{lang}(P_{s''})$ is finite and $s'' \in$ Finite-halt.

So $s \in \text{No-halt} \iff s'' \notin \text{Finite-halt}$. A recognizer for Finite-halt would decide No-halt by mapping $s$ to $s''$ and flipping the answer, which is impossible. The same equivalence with flipped answers shows that the complement of Finite-halt is unrecognizable too. So neither Finite-halt nor its complement is recognizable.
