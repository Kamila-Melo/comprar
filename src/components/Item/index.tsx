import { View, Text, TouchableOpacity } from "react-native";
import { Trash2 } from "lucide-react-native";


import { styles } from './styles'
import { StatusIcons } from '../StatusIcons';
import { FilterStatus } from "@/types/FilterStaus";


type ItemData = {
    status: FilterStatus;
    description: string;
}

type Props = {
    data: ItemData;
    onRemove: () => void
    onStatus: () => void
}

export function Item({ data, onRemove, onStatus }: Props){
    return(
        <View style={styles.container}>
            <TouchableOpacity activeOpacity={0.8} onPress={ onStatus }>
                <StatusIcons status={data.status} />
            </TouchableOpacity>
            <Text style={styles.description}>{data.description}</Text>
            <TouchableOpacity onPress={ onRemove }>
                <Trash2 size={18} color="#828282" />
            </TouchableOpacity>
        </View>
    )
}