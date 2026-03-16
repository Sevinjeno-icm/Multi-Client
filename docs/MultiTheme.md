Created Theme file with material ui, with parameter of config in it as it the values should come from config [the correct client which env.local has ]
                
Then created a file Approvider in the core folder, inside the appProvider file , we fetch the correct client and send that client data to theme file which we have created 

so we get correct theme data in AppProvider and then the theme is set, and later AppProvider is placed in the layout as all the pages should get the theme..

Like this Dynamic Multi Client Theme Engine is implemented. 


