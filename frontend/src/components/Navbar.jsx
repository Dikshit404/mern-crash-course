import { Center, HStack } from '@chakra-ui/react'
import { base } from 'framer-motion/client'
import React from 'react'

const Navbar = () => {
  return (
    <Container maxW={"1140"} px={4}>
        <Flex
        h={16}
        alignItems="center"
        justifyContent={"spacebetween"}
        flexDir={{
            base: "column",
            sm: "row",
        }}>
            <Text
            fontSize={{base:"22",sm:"28"}}
            fontWeight={"bold"}
            textTransform={"uppercase"}
            textAlign={"Center"}
            bgGradient={"linear(to-r,cyan.500,blue.500)"}
            bgClip={"text"}>
                <link to={"/"}>Product Store 🛒 </link>
            </Text>
            <HStack spacing={2}alignItems={"center"}>
                <link to={"/create"}>
                    <Button>
                    <PlusSquareIcon fontSize={20}/>
                     
                    </Button>
                </link>

            </HStack>
        </Flex>

  </Container> )
  
}

export default Navbar