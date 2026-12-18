---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q89"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 89
question_label: "2.5 #41"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (pp. 210-211)"
has_diagram: false
---

## Problem

In this exercise, we prove the Schröder-Bernstein theorem. Suppose that $A$ and $B$ are sets where $|A| \le |B|$ and $|B| \le |A|$. This means that there are injections $f : A \to B$ and $g : B \to A$. To prove the theorem, we must show that there is a bijection $h : A \to B$, implying that $|A| = |B|$.

To build $h$, we construct the chain of an element $a \in A$. This chain contains the elements $a, f(a), g(f(a)), f(g(f(a))), g(f(g(f(a)))), \dots$. It also may contain more elements that precede $a$, extending the chain backwards. So, if there is a $b \in B$ with $g(b) = a$, then $b$ will be the term of the chain just before $a$. Because $g$ may not be a surjection, there may not be any such $b$, so that $a$ is the first element of the chain. If such a $b$ exists, because $g$ is an injection, it is the unique element of $B$ mapped by $g$ to $a$; we denote it by $g^{-1}(a)$. (Note that this defines $g^{-1}$ as a partial function from $B$ to $A$.) We extend the chain backwards as long as possible in the same way, adding $f^{-1}(g^{-1}(a)), g^{-1}(f^{-1}(g^{-1}(a))), \dots$. To construct the proof, complete these five parts.

a) Show that every element in $A$ or in $B$ belongs to exactly one chain.

b) Show that there are four types of chains: chains that form a loop, that is, carrying them forward from every element in the chain will eventually return to this element (type 1), chains that go backwards without stopping (type 2), chains that go backwards and end in the set $A$ (type 3), and chains that go backwards and end in the set $B$ (type 4).

c) We now define a function $h : A \to B$. We set $h(a) = f(a)$ when $a$ belongs to a chain of type 1, 2, or 3. Show that we can define $h(a)$ when $a$ is in a chain of type 4, by taking $h(a) = g^{-1}(a)$. In parts (d) and (e), we show that this function is a bijection from $A$ to $B$, proving the theorem.

d) Show that $h$ is one-to-one. (You can consider chains of types 1, 2, and 3 together, but chains of type 4 separately.)

e) Show that $h$ is onto. (You need to consider chains of types 1, 2, and 3 together, but chains of type 4 separately.)

## Hint

Model $A \cup B$ as a graph with edges $a \to f(a)$ and $b \to g(b)$. Every vertex has out-degree one and in-degree at most one, so each connected component is a cycle, a two-way infinite path, or a ray. The four chain types are the possible left ends. Define $h$ to map forward on the first three types and backward on type 4.

## Solution

Consider the directed graph with vertices $A \cup B$ and edges $a \to f(a)$ for $a \in A$ and $b \to g(b)$ for $b \in B$. Every vertex has exactly one outgoing edge. Since $f$ and $g$ are injective, every vertex has at most one incoming edge.

**a)** Define $x \sim y$ when $x = y$ or one reaches the other by following edges forward or backward finitely many times. This is an equivalence relation, its classes are the chains, and every element lies in exactly one class.

**b)** Each vertex has at most one predecessor and one successor, so a chain is a connected path in the graph. The possibilities are:

- type 1: a cycle (following forward returns to the starting element),
- type 2: a path infinite in both directions (backwards never stops),
- type 3: a ray whose backward end is an element of $A$ (no predecessor in $B$, because such an endpoint has no incoming edge from $g$),
- type 4: a ray whose backward end is an element of $B$ (no predecessor in $A$).

These exhaust the possibilities because walking backwards either loops, continues forever, or stops at a vertex with no predecessor, which lies in $A$ or in $B$.

**c)** Let $a \in A$ lie in a type 4 chain. The chain's backward end is in $B$, so walking backwards from $a$ does not stop at $A$. In particular $a$ has a predecessor in $B$, namely the unique $b$ with $g(b) = a$. Hence $g^{-1}(a)$ is defined and lies in the same chain.

**d)** Suppose $h(a_1) = h(a_2)$.

If $a_1$ and $a_2$ lie in different chains, then $h(a_1)$ lies in the chain of $a_1$ and $h(a_2)$ in the chain of $a_2$, so the two chains would coincide, a contradiction. Hence they lie in the same chain.

- In a chain of type 1, 2, or 3, $h$ is $f$, so $f(a_1) = f(a_2)$ and injectivity of $f$ gives $a_1 = a_2$.
- In a chain of type 4, $h$ is $g^{-1}$, which is injective on its domain, so $a_1 = a_2$.

**e)** Let $b \in B$ and let $C$ be its chain.

- If $C$ is of type 1, 2, or 3: $b$ has a predecessor under $f$. Otherwise $b$ would be the backward end of $C$, but types 1 and 2 have no backward end and the backward end of type 3 lies in $A$. Choose $a \in A$ with $f(a) = b$. Then $a \in C$ and $h(a) = f(a) = b$.
- If $C$ is of type 4: set $a = g(b)$. Then $a$ lies in $C$, and $h(a) = g^{-1}(a) = b$ because $g(b) = a$ and $g$ is injective.

Hence $h$ is onto. Together with (d), $h$ is a bijection from $A$ to $B$, so $|A| = |B|$.
