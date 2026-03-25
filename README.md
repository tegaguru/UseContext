# React Context API

I learnt about the context Api. It was invented to stop prop drilling in a situation where you are trying to share values within deeply nested levels of component without passing props through each level of component.

Here there are two major components which are the;
Provider component - This is the one that holds the state values. Where you wrap your children component in. You get to use the createContext function and then pass the value you want to share in the Context.Provider.
Consumer component - This can be any of the deeply nested child that wants to share the values with the parent component. Here you use the useContext hook to consume the value that is being shared in that context.
