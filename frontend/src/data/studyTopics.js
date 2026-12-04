// Study notes shown on the Learn page. Plain data so topics are easy to add.
// simple: one short, easy sentence that defines the topic
// terms: small glossary of words used in the topic
// diagram: key into DIAGRAMS (src/components/StudyDiagrams.jsx)

export const STUDY_TOPICS = [
  {
    id: 'big-o',
    title: 'Time complexity (Big-O)',
    level: 'Basics',
    diagram: 'bigo',
    simple: 'Big-O tells you how much slower your code gets when the input gets bigger.',
    summary:
      'We do not measure time in seconds, because every computer is different. Instead we count how many steps the code takes when the input size n grows. This helps you pick the faster solution.',
    terms: [
      ['n', 'The size of the input, for example the number of items in a list.'],
      ['Worst case', 'The most steps your code can ever take.'],
      ['Space complexity', 'How much extra memory your code needs.'],
    ],
    points: [
      'Ignore small details. 3n + 10 is just O(n).',
      'Think about the worst case, unless the question says something else.',
      'One loop over n items is O(n). A loop inside a loop is usually O(n^2).',
      'If you cut the input in half every step (like binary search), it is O(log n).',
    ],
    code: {
      lang: 'Python',
      text: `def has_pair_with_sum(nums, target):
    seen = set()              # extra memory: O(n)
    for x in nums:            # one pass: O(n) time
        if target - x in seen:
            return True
        seen.add(x)
    return False

print(has_pair_with_sum([4, 9, 1, 7], 8))   # 1 + 7`,
      output: 'True',
    },
    table: [
      ['O(1)', 'Constant', 'Read arr[i]'],
      ['O(log n)', 'Logarithmic', 'Binary search'],
      ['O(n)', 'Linear', 'Scan an array'],
      ['O(n log n)', 'Linearithmic', 'Merge sort'],
      ['O(n^2)', 'Quadratic', 'Loop inside a loop, bubble sort'],
      ['O(2^n)', 'Exponential', 'Simple Fibonacci recursion'],
    ],
    tableHead: ['Class', 'Name', 'Example'],
    tips: [
      'Always tell both the time and the space of your solution.',
      'Start with the simple slow solution, then explain how to make it faster.',
    ],
  },
  {
    id: 'arrays',
    title: 'Arrays',
    level: 'Basics',
    diagram: 'array',
    simple: 'An array is a row of boxes, each holding one value, and each box has a number called an index.',
    summary:
      'The values of an array are stored next to each other in memory. Because of this, the computer can jump straight to any box using its index.',
    terms: [
      ['Index', 'The position number of a box. It starts at 0.'],
      ['Element', 'One value stored in the array.'],
      ['Shift', 'Moving elements one place left or right to make or remove space.'],
    ],
    points: [
      'Reading a value by index is O(1). It is instant.',
      'Adding or removing in the middle is O(n), because the other values must shift.',
      'Searching an unsorted array is O(n). In a sorted array you can use binary search, which is O(log n).',
      'Two pointers and sliding window are the two tricks used most with arrays.',
    ],
    code: {
      lang: 'Python',
      text: `def reverse_in_place(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1
    return arr

print(reverse_in_place([1, 2, 3, 4, 5]))`,
      output: '[5, 4, 3, 2, 1]',
    },
    table: [
      ['Read by index', 'O(1)'],
      ['Search (not sorted)', 'O(n)'],
      ['Add or remove in the middle', 'O(n)'],
      ['Add at the end', 'O(1) on average'],
    ],
    tableHead: ['Action', 'Time'],
    tips: [
      'Test an empty array and an array with one value before you submit.',
      'If the array is sorted, think of binary search or two pointers first.',
    ],
  },
  {
    id: 'linked-lists',
    title: 'Linked lists',
    level: 'Basics',
    diagram: 'linkedlist',
    simple: 'A linked list is a chain. Each link holds a value and knows where the next link is.',
    summary:
      'Each item in a linked list is called a node. A node stores a value and a pointer to the next node. The nodes can be anywhere in memory, because the pointers connect them.',
    terms: [
      ['Node', 'One item of the list. It has a value and a pointer.'],
      ['Pointer', 'A link that tells you where the next node is.'],
      ['Head', 'The first node of the list.'],
      ['null / None', 'Means there is no next node. It marks the end.'],
    ],
    points: [
      'Adding or removing at the head is O(1).',
      'To reach the k-th node you must walk from the head, so it takes O(k).',
      'You cannot jump to a position directly, unlike an array.',
      'A slow pointer and a fast pointer can find the middle node or find a loop.',
    ],
    code: {
      lang: 'Python',
      text: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

def reverse(head):
    prev = None
    while head:
        nxt = head.next      # remember the rest
        head.next = prev     # flip the pointer
        prev, head = head, nxt
    return prev

# build 1 -> 2 -> 3
a, b, c = Node(1), Node(2), Node(3)
a.next, b.next = b, c

node = reverse(a)
out = []
while node:
    out.append(node.data)
    node = node.next
print(out)`,
      output: '[3, 2, 1]',
    },
    table: [
      ['Add at head', 'O(1)'],
      ['Search by value', 'O(n)'],
      ['Remove a node (singly linked)', 'O(n), because you first find the node before it'],
    ],
    tableHead: ['Action', 'Time'],
    tips: [
      'Draw the nodes and arrows on paper. Most pointer mistakes become clear.',
      'Use a dummy head node so you do not need a special case when the head changes.',
    ],
  },
  {
    id: 'stacks-queues',
    title: 'Stacks and queues',
    level: 'Basics',
    diagram: 'stackqueue',
    simple: 'A stack is like a pile of plates: the last plate you put on top is the first you take. A queue is like a line at a shop: the first person in line is served first.',
    summary:
      'Both are ways to keep items in a fixed order. A stack gives back the newest item first. A queue gives back the oldest item first. Their main actions take O(1) time.',
    terms: [
      ['LIFO', 'Last In, First Out. This is how a stack works.'],
      ['FIFO', 'First In, First Out. This is how a queue works.'],
      ['Push / Pop', 'Push puts an item on top of a stack. Pop takes the top item off.'],
      ['Enqueue / Dequeue', 'Enqueue adds an item at the back. Dequeue takes the item at the front.'],
    ],
    points: [
      'Stack is used for undo, for function calls and for checking brackets.',
      'Queue is used for waiting lines, scheduling and breadth-first search.',
      'In Python, a list works as a stack. collections.deque works as a queue.',
    ],
    code: {
      lang: 'Python',
      text: `def is_balanced(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(is_balanced("{[()]}"))
print(is_balanced("{[(])}"))`,
      output: 'True\nFalse',
    },
    table: [
      ['Stack push or pop', 'O(1)'],
      ['Queue enqueue or dequeue (deque)', 'O(1)'],
      ['Search for a value', 'O(n)'],
    ],
    tableHead: ['Action', 'Time'],
    tips: [
      'If the question says "most recent" or has brackets inside brackets, think stack.',
      'Do not use list.pop(0) as a queue in Python, because it is slow (O(n)). Use deque.',
    ],
  },
  {
    id: 'trees',
    title: 'Trees and BST',
    level: 'Core',
    diagram: 'tree',
    simple: 'A tree is like a family tree. There is one node at the top and every node can have children below it.',
    summary:
      'In a binary tree every node has at most two children, a left child and a right child. A binary search tree (BST) has one more rule: smaller values go to the left and bigger values go to the right.',
    terms: [
      ['Root', 'The top node of the tree.'],
      ['Leaf', 'A node that has no children.'],
      ['Height', 'How many levels the tree has from top to bottom.'],
      ['Traversal', 'Visiting every node of the tree in some order.'],
    ],
    points: [
      'Preorder, inorder and postorder go deep first. Level order goes row by row using a queue.',
      'Inorder on a BST gives the values in sorted order.',
      'Search, add and remove take O(h), where h is the height. In a balanced tree h is about log n.',
      'Most tree problems are easy with recursion: solve the left side, solve the right side, then combine.',
    ],
    code: {
      lang: 'Python',
      text: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def inorder(node, out):
    if node is None:
        return out
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)
    return out

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

root = TreeNode(8)
root.left, root.right = TreeNode(3), TreeNode(10)
root.left.left, root.left.right = TreeNode(1), TreeNode(6)
root.right.right = TreeNode(14)

print(inorder(root, []))
print(height(root))`,
      output: '[1, 3, 6, 8, 10, 14]\n3',
    },
    table: [
      ['BST search or add (balanced)', 'O(log n)'],
      ['BST search or add (one-sided, like a line)', 'O(n)'],
      ['Visit every node', 'O(n)'],
    ],
    tableHead: ['Action', 'Time'],
    tips: [
      'Always check for an empty node (None) first. It is the base case of most tree code.',
      'Here height counts nodes, so a single node has height 1.',
    ],
  },
  {
    id: 'graphs',
    title: 'Graphs, BFS and DFS',
    level: 'Core',
    diagram: 'graph',
    simple: 'A graph is a set of points (nodes) joined by lines (edges). Think of cities and the roads between them.',
    summary:
      'Graphs show how things are connected, like friends on social media or roads on a map. We usually store a graph as an adjacency list: for each node, a list of its neighbours.',
    terms: [
      ['Node (vertex)', 'One point in the graph.'],
      ['Edge', 'A line that connects two nodes.'],
      ['Neighbour', 'A node that is directly connected to another node.'],
      ['Visited', 'A note that says we have already seen this node.'],
    ],
    points: [
      'BFS (breadth-first search) visits nodes level by level using a queue. It finds the shortest path when all edges are equal.',
      'DFS (depth-first search) goes as deep as it can first, using recursion or a stack.',
      'Always keep a visited set. Without it, a loop in the graph makes the search run forever.',
      'Both BFS and DFS take O(V + E): V is the number of nodes and E is the number of edges.',
    ],
    code: {
      lang: 'Python',
      text: `from collections import deque

graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D'],
    'C': ['A', 'E'],
    'D': ['B', 'E'],
    'E': ['C', 'D'],
}

def bfs(start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph[node]:
            if nxt not in visited:
                visited.add(nxt)
                queue.append(nxt)
    return order

print(bfs('A'))`,
      output: "['A', 'B', 'C', 'D', 'E']",
    },
    table: [
      ['BFS or DFS time', 'O(V + E)'],
      ['Memory for the adjacency list', 'O(V + E)'],
      ['Memory for visited and queue', 'O(V)'],
    ],
    tableHead: ['Item', 'Cost'],
    tips: [
      'A grid is also a graph. Each cell has up to four neighbours.',
      'Remember: BFS for the shortest path, DFS to explore every path.',
    ],
  },
  {
    id: 'sorting',
    title: 'Sorting',
    level: 'Core',
    diagram: 'sorting',
    simple: 'Sorting means putting items in order, like arranging numbers from smallest to largest.',
    summary:
      'Simple sorting methods are easy to write but slow on big lists. Merge sort and quick sort are the fast ones that are used most.',
    terms: [
      ['Swap', 'Exchange the places of two items.'],
      ['Pass', 'One full trip through the list.'],
      ['Stable sort', 'A sort that keeps equal items in their original order.'],
    ],
    points: [
      'Bubble, selection and insertion sort take O(n^2) time in the worst case.',
      'Merge sort always takes O(n log n) time, but it needs O(n) extra memory.',
      'Quick sort takes O(n log n) time on average and O(n^2) in the worst case.',
      'In real projects use the built-in sort. Learn the methods for interviews.',
    ],
    code: {
      lang: 'Python',
      text: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:      # already sorted, stop early
            break
    return arr

print(bubble_sort([5, 3, 8, 1]))`,
      output: '[1, 3, 5, 8]',
    },
    table: [
      ['Bubble sort', 'O(n^2)', 'O(1)'],
      ['Insertion sort', 'O(n^2)', 'O(1)'],
      ['Merge sort', 'O(n log n)', 'O(n)'],
      ['Quick sort', 'O(n log n) on average', 'O(log n)'],
    ],
    tableHead: ['Method', 'Time', 'Extra memory'],
    tips: [
      'Insertion sort is fast when the list is already almost sorted.',
      'Be ready to explain one slow sort and one fast sort.',
    ],
  },
  {
    id: 'recursion',
    title: 'Recursion',
    level: 'Core',
    diagram: 'recursion',
    simple: 'Recursion is when a function calls itself to solve a smaller piece of the same problem.',
    summary:
      'Think of opening a set of nesting dolls. You open one, find a smaller one inside, and repeat until you reach the smallest doll. That last step is the base case, where the function stops.',
    terms: [
      ['Base case', 'The simple case where the function stops calling itself.'],
      ['Call stack', 'The pile of function calls that are waiting to finish.'],
      ['Backtracking', 'Try a choice, go forward, and if it fails, undo it and try another.'],
    ],
    points: [
      'Every recursive function needs a base case, and each call must move closer to it.',
      'Each call waits on the call stack until it returns. Very deep recursion can crash with a stack overflow.',
      'If the same smaller problem is solved again and again, save the answer. That idea is called dynamic programming.',
    ],
    code: {
      lang: 'Python',
      text: `def factorial(n):
    if n <= 1:                 # base case
        return 1
    return n * factorial(n - 1)

print(factorial(4))`,
      output: '24',
    },
    table: [
      ['factorial(n)', 'O(n) time, O(n) stack memory'],
      ['Simple Fibonacci recursion', 'O(2^n) time'],
    ],
    tableHead: ['Function', 'Cost'],
    tips: [
      'Write the base case first. Forgetting it is the most common mistake.',
      'Trace a small input by hand, like factorial(3), to check your logic.',
    ],
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic programming',
    level: 'Advanced',
    diagram: 'dp',
    simple: 'Dynamic programming means: solve each small problem once, write the answer down, and reuse it.',
    summary:
      'Some problems repeat the same small work again and again. Instead of redoing it, we store the answer the first time and look it up later. This can turn a very slow solution into a fast one.',
    terms: [
      ['Sub-problem', 'A smaller version of the main problem.'],
      ['Memoization', 'Saving answers in a dictionary while using recursion (top-down).'],
      ['Tabulation', 'Filling a table from the smallest case upwards (bottom-up).'],
      ['Recurrence', 'A rule that builds a bigger answer from smaller answers, like f(n) = f(n-1) + f(n-2).'],
    ],
    points: [
      'Use it when the same sub-problems repeat and the best answer is built from best smaller answers.',
      'Top-down: write the recursion, then add a cache.',
      'Bottom-up: fill a table from the smallest case up to the answer.',
      'Steps: decide what the state is, write the recurrence, set the base cases, pick the order.',
    ],
    code: {
      lang: 'Python',
      text: `def fib(n, memo=None):
    if memo is None:
        memo = {}
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(fib(7))
print(fib(50))`,
      output: '13\n12586269025',
    },
    table: [
      ['Simple recursion', 'O(2^n)'],
      ['With memoization or a table', 'O(n)'],
    ],
    tableHead: ['Fibonacci method', 'Time'],
    tips: [
      'First write the slow recursion. Then notice which calls repeat. That is where you add the cache.',
      'Write the recurrence in plain words before you write any code.',
    ],
  },
];
