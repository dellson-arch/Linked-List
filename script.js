// class Node{
//     constructor(val){
//         this.val = val
//         this.next = null
//     }
// }
// class LinkedList{
//     constructor(){
//         this.head = null
//         this.size = 0
//     }
//     insertAtFirst(val){
//      let newNode = new Node(val)
//      if(this.head === null){
//         this.head = newNode
//         return
//      }
//      newNode.next = this.head
//      this.head = newNode
//      this.size++
//     }

//     insertAtLast(val){
//         this.size++
//         const newNode = new Node(val)
//         if(this.head == null){
//             this.head = newNode;
//             return
//         }
//         let temp = this.head
//         while(temp.next != null){ //temp ki next jaha null ho jaye tab kuch karna hai 
//             temp = temp.next
//         }
//         temp.next = newNode
//     }

//     deleteAtFirst(){
//         if(this.head === null){
//             console.log("empty list");
//             return
//         }
//         this.size--
//         this.head = this.head.next
//     }

//     deleteAtLast(){ //jisko delete karna hai uske ek kadam pehle tak poucho matlab check temp.next.next jabtak null na hojaye tab tak
//          if(this.head === null){
//             console.log("empty list");
//             return
//         }
//         this.size--
//         let temp = this.head
//         while(temp.next.next != null){
//             temp = temp.next
//         }
//         temp.next = temp.next.next
//     }

//     insertAtIndex(val , index){
//         if(index < 0 || index > this.size){
//             console.log("not possible");
//             return
//         }
//         this.size++;
//         let newNode = new Node(val)
//         if(this.head == null){
//             this.head = newNode
//             return
//         }
//         let temp = this.head;
//         for(let i = 0 ; i < index-1 ; i++){
//             temp = temp.next 
//         }
//         newNode.next = temp.next
//         temp.next = newNode
//     }

//     deleteAtIndex(index){
//         if(index < 0 || index >= size ){
//             console.log("invalid index");
//             return
//         }
//         if(this.head == null){
//             console.log("list is empty");
//             return
//         }
//         this.size--;
//         let temp = this.head;
//         for(let i = 0 ; i < index-1 ; i++){
//             temp = temp.next;
//         }
//         temp.next = temp.next.next
//     }

//     printLL(){
//         if(this.head === null){
//             console.log("empty list");
//             return
//         }
//         let temp = this.head;
//         while(temp != null){
//             process.stdout.write(temp.val + "-->")
//             temp = temp.next
//         }
//         console.log(null)
//     }
// }

// let obj = new LinkedList();
// obj.insertAtFirst(10)
// obj.insertAtFirst(20)
// obj.insertAtFirst(30)
// obj.insertAtFirst(40)
// obj.printLL()
// obj.insertAtLast(100)
// obj.printLL()
// obj.deleteAtFirst()
// obj.printLL()
// obj.deleteAtLast()
// obj.printLL()
// obj.insertAtIndex(100 , 1)
// obj.printLL()














class queue{
    constructor(){
        this.items = []
        this.front = this.rear = 0
    }
    insertAtLast(val){
        // this.items.push(val)
        this.items[this.rear] = val
        this.rear++
    }
    insertAtFirst(val){
      this.front--;
      this.items[this.front] = val
    }
    deleteAtFirst(){
        if(this.isEmpty()){
            console.log("queue is empty")
            return
        }
    //    return this.items.shift()
    const data = this.items[this.front]
    delete this.items[this.front]
    this.front++
    return data
    }
    deleteAtLast(){
     this.rear--
      const data = this.items[this.rear]
      delete this.items[this.rear]
      return data
    }
    isEmpty(){
        // return this.items.length == 0 
        return this.front == this.rear
    }
    print(){
        for(let i = this.front ; i < this.rear; i++){
            process.stdout.write(this.items[i] + " ")
        }
    }
}

let obj = new queue();
obj.insertAtLast(10)
obj.insertAtLast(20)
obj.insertAtFirst(30)
obj.insertAtFirst(40)
obj.print()
console.log()
console.log(obj.items);
console.log(obj.deleteAtFirst());
console.log(obj.deleteAtLast());
obj.print()
console.log(obj.items)
