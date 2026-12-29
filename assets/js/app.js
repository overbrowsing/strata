/* ------------------- Hyparquet ------------------- */

function hyparquetLibrary() {
var hyparquet=(()=>{var Le=Object.defineProperty;var en=Object.getOwnPropertyDescriptor;var tn=Object.getOwnPropertyNames;var nn=Object.prototype.hasOwnProperty;var rn=(e,t)=>{for(var r in t)Le(e,r,{get:t[r],enumerable:!0})},on=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of tn(t))!nn.call(e,i)&&i!==r&&Le(e,i,{get:()=>t[i],enumerable:!(n=en(t,i))||n.enumerable});return e};var fn=(e)=>on(Le({},"__esModule",{value:!0}),e);var Wn={};rn(Wn,{parquetMetadata:()=>re,parquetMetadataAsync:()=>G,parquetRead:()=>Re,parquetReadObjects:()=>tt,parquetSchema:()=>R});var Be=["BOOLEAN","INT32","INT64","INT96","FLOAT","DOUBLE","BYTE_ARRAY","FIXED_LEN_BYTE_ARRAY"],O=["PLAIN","GROUP_VAR_INT","PLAIN_DICTIONARY","RLE","BIT_PACKED","DELTA_BINARY_PACKED","DELTA_LENGTH_BYTE_ARRAY","DELTA_BYTE_ARRAY","RLE_DICTIONARY","BYTE_STREAM_SPLIT"],ot=["REQUIRED","OPTIONAL","REPEATED"],ft=["UTF8","MAP","MAP_KEY_VALUE","LIST","ENUM","DECIMAL","DATE","TIME_MILLIS","TIME_MICROS","TIMESTAMP_MILLIS","TIMESTAMP_MICROS","UINT_8","UINT_16","UINT_32","UINT_64","INT_8","INT_16","INT_32","INT_64","JSON","BSON","INTERVAL"],st=["UNCOMPRESSED","SNAPPY","GZIP","LZO","BROTLI","LZ4","ZSTD","LZ4_RAW"],de=["DATA_PAGE","INDEX_PAGE","DICTIONARY_PAGE","DATA_PAGE_V2"],at=["UNORDERED","ASCENDING","DESCENDING"],lt=["SPHERICAL","VINCENTY","THOMAS","ANDOYER","KARNEY"];function me(e){let t=pe(e);if(t.type===1)return{type:"Point",coordinates:Se(e,t)};if(t.type===2)return{type:"LineString",coordinates:Ne(e,t)};if(t.type===3)return{type:"Polygon",coordinates:ct(e,t)};if(t.type===4){let r=[];for(let n=0;n<t.count;n++)r.push(Se(e,pe(e)));return{type:"MultiPoint",coordinates:r}}else if(t.type===5){let r=[];for(let n=0;n<t.count;n++)r.push(Ne(e,pe(e)));return{type:"MultiLineString",coordinates:r}}else if(t.type===6){let r=[];for(let n=0;n<t.count;n++)r.push(ct(e,pe(e)));return{type:"MultiPolygon",coordinates:r}}else if(t.type===7){let r=[];for(let n=0;n<t.count;n++)r.push(me(e));return{type:"GeometryCollection",geometries:r}}else throw new Error(`Unsupported geometry type: ${t.type}`)}function pe(e){let{view:t}=e,r=t.getUint8(e.offset++)===1,n=t.getUint32(e.offset,r);e.offset+=4;let i=n%1e3,o=Math.floor(n/1e3),f=0;i>1&&i<=7&&(f=t.getUint32(e.offset,r),e.offset+=4);let s=2;return o&&s++,o===3&&s++,{littleEndian:r,type:i,dim:s,count:f}}function Se(e,t){let r=[];for(let n=0;n<t.dim;n++){let i=e.view.getFloat64(e.offset,t.littleEndian);e.offset+=8,r.push(i)}return r}function Ne(e,t){let r=[];for(let n=0;n<t.count;n++)r.push(Se(e,t));return r}function ct(e,t){let{view:r}=e,n=[];for(let i=0;i<t.count;i++){let o=r.getUint32(e.offset,t.littleEndian);e.offset+=4,n.push(Ne(e,{...t,count:o}))}return n}var ut=new TextDecoder,M={timestampFromMilliseconds(e){return new Date(Number(e))},timestampFromMicroseconds(e){return new Date(Number(e/1000n))},timestampFromNanoseconds(e){return new Date(Number(e/1000000n))},dateFromDays(e){return new Date(e*864e5)},stringFromBytes(e){return e&&ut.decode(e)},jsonFromBytes(e){return e&&JSON.parse(ut.decode(e))},geometryFromBytes(e){return e&&me({view:new DataView(e.buffer,e.byteOffset,e.byteLength),offset:0})},geographyFromBytes(e){return e&&me({view:new DataView(e.buffer,e.byteOffset,e.byteLength),offset:0})},uuidFromBytes(e){if(!e)return;let t=Array.from(e,(r)=>r.toString(16).padStart(2,"0")).join("");return t.slice(0,8)+"-"+t.slice(8,12)+"-"+t.slice(12,16)+"-"+t.slice(16,20)+"-"+t.slice(20,32)}};function Pe(e,t,r,n){if(t&&r.endsWith("_DICTIONARY")){let i=e;e instanceof Uint8Array&&!(t instanceof Uint8Array)&&(i=new t.constructor(e.length));for(let o=0;o<e.length;o++)i[o]=t[e[o]];return i}else return Oe(e,n)}function Oe(e,t){let{element:r,parsers:n,utf8:i=!0,schemaPath:o}=t,{type:f,converted_type:s,logical_type:l}=r,d=r.repetition_type!=="REQUIRED";if(o?.some((a)=>a.element.logical_type?.type==="VARIANT")&&f==="BYTE_ARRAY"&&s!=="UTF8"&&l?.type!=="STRING")return e;if(s==="DECIMAL"){let u=10**-(r.scale||0),m=new Array(e.length);for(let p=0;p<m.length;p++)e[p]instanceof Uint8Array?m[p]=Me(e[p])*u:m[p]=Number(e[p])*u;return m}if(!s&&f==="INT96")return Array.from(e).map((a)=>n.timestampFromNanoseconds(sn(a)));if(s==="DATE")return Array.from(e).map((a)=>n.dateFromDays(a));if(s==="TIMESTAMP_MILLIS")return Array.from(e).map((a)=>n.timestampFromMilliseconds(a));if(s==="TIMESTAMP_MICROS")return Array.from(e).map((a)=>n.timestampFromMicroseconds(a));if(s==="JSON")return e.map((a)=>n.jsonFromBytes(a));if(s==="BSON")throw new Error("parquet bson not supported");if(s==="INTERVAL")throw new Error("parquet interval not supported");if(l?.type==="GEOMETRY")return e.map((a)=>n.geometryFromBytes(a));if(l?.type==="GEOGRAPHY")return e.map((a)=>n.geographyFromBytes(a));if(l?.type==="UUID")return e.map((a)=>n.uuidFromBytes(a));if(s==="UTF8"||l?.type==="STRING"||i&&f==="BYTE_ARRAY")return e.map((a)=>n.stringFromBytes(a));if(s==="UINT_64"||l?.type==="INTEGER"&&l.bitWidth===64&&!l.isSigned){if(e instanceof BigInt64Array)return new BigUint64Array(e.buffer,e.byteOffset,e.length);let a=d?new Array(e.length):new BigUint64Array(e.length);for(let u=0;u<a.length;u++)a[u]=e[u];return a}if(s==="UINT_32"||l?.type==="INTEGER"&&l.bitWidth===32&&!l.isSigned){if(e instanceof Int32Array)return new Uint32Array(e.buffer,e.byteOffset,e.length);let a=d?new Array(e.length):new Uint32Array(e.length);for(let u=0;u<a.length;u++)a[u]=e[u]<0?4294967296+e[u]:e[u];return a}if(l?.type==="FLOAT16")return Array.from(e).map(Ue);if(l?.type==="TIMESTAMP"){let{unit:a}=l,u=n.timestampFromMilliseconds;a==="MICROS"&&(u=n.timestampFromMicroseconds),a==="NANOS"&&(u=n.timestampFromNanoseconds);let m=new Array(e.length);for(let p=0;p<m.length;p++)m[p]=u(e[p]);return m}return e}function Me(e){if(!e.length)return 0;let t=0n;for(let n of e)t=t*256n+BigInt(n);let r=e.length*8;return t>=2n**BigInt(r-1)&&(t-=2n**BigInt(r)),Number(t)}function sn(e){let t=(e>>64n)-2440588n,r=e&0xffffffffffffffffn;return t*86400000000000n+r}function Ue(e){if(!e)return;let t=e[1]<<8|e[0],r=t>>15?-1:1,n=t>>10&31,i=t&1023;return n===0?r*2**-14*(i/1024):n===31?i?NaN:r*(1/0):r*2**(n-15)*(1+i/1024)}function dt(e,t,r){let n=e[t],i=[],o=1;if(n.num_children)for(;i.length<n.num_children;){let f=e[t+o],s=dt(e,t+o,[...r,f.name]);o+=s.count,i.push(s)}return{count:o,element:n,children:i,path:r}}function _e(e,t){let r=dt(e,0,[]),n=[r];for(let i of t){let o=r.children.find((f)=>f.element.name===i);if(!o)throw new Error(`parquet schema element not found: ${t}`);n.push(o),r=o}return n}function he(e){let t=[];function r(n){if(n.children.length)for(let i of n.children)r(i);else t.push(n.path.join("."))}return r(e),t}function De(e){let t=0;for(let{element:r}of e)r.repetition_type==="REPEATED"&&t++;return t}function ne(e){let t=0;for(let{element:r}of e.slice(1))r.repetition_type!=="REQUIRED"&&t++;return t}function pt(e){if(!e||e.element.converted_type!=="LIST"||e.children.length>1)return!1;let t=e.children[0];return!(t.children.length>1||t.element.repetition_type!=="REPEATED")}function mt(e){if(!e||e.element.converted_type!=="MAP"||e.children.length>1)return!1;let t=e.children[0];return!(t.children.length!==2||t.element.repetition_type!=="REPEATED"||t.children.find((i)=>i.element.name==="key")?.element.repetition_type==="REPEATED"||t.children.find((i)=>i.element.name==="value")?.element.repetition_type==="REPEATED")}function Ce(e){if(e.length!==2)return!1;let[,t]=e;return!(t.element.repetition_type==="REPEATED"||t.children.length)}function N(e){let t={},r=0;for(;e.offset<e.view.byteLength;){let n=e.view.getUint8(e.offset++),i=n&15;if(i===0)break;let o=n>>4;r=o?r+o:_t(e),t[`field_${r}`]=$e(e,i)}return t}function $e(e,t){switch(t){case 1:return!0;case 2:return!1;case 3:return e.view.getInt8(e.offset++);case 4:case 5:return _t(e);case 6:return ge(e);case 7:{let r=e.view.getFloat64(e.offset,!0);return e.offset+=8,r}case 8:{let r=U(e),n=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,r);return e.offset+=r,n}case 9:{let r=e.view.getUint8(e.offset++),n=r&15,i=r>>4;i===15&&(i=U(e));let o=n===1||n===2,f=new Array(i);for(let s=0;s<i;s++)f[s]=o?$e(e,3)===1:$e(e,n);return f}case 12:return N(e);default:throw new Error(`thrift unhandled type: ${t}`)}}function U(e){let t=0,r=0;for(;;){let n=e.view.getUint8(e.offset++);if(t|=(n&127)<<r,!(n&128))return t;r+=7}}function an(e){let t=0n,r=0n;for(;;){let n=e.view.getUint8(e.offset++);if(t|=BigInt(n&127)<<r,!(n&128))return t;r+=7n}}function _t(e){let t=U(e);return t>>>1^-(t&1)}function ge(e){let t=an(e);return t>>1n^-(t&1n)}function ht(e,t){let r=new Map,n=t?.find(({key:o})=>o==="geo")?.value,i=(n&&JSON.parse(n)?.columns)??{};for(let[o,f]of Object.entries(i)){if(f.encoding!=="WKB")continue;let s=f.edges==="spherical"?"GEOGRAPHY":"GEOMETRY",l=f.crs?.id??f.crs?.ids?.[0],d=l?`${l.authority}:${l.code.toString()}`:void 0;r.set(o,{type:s,crs:d})}for(let o=1;o<e.length;o++){let{logical_type:f,name:s,num_children:l,type:d}=e[o];if(l){o+=l;continue}d==="BYTE_ARRAY"&&!f&&(e[o].logical_type=r.get(s))}}var ln=1<<19,cn=new TextDecoder;function P(e){return e&&cn.decode(e)}async function G(e,{parsers:t,initialFetchSize:r=ln,geoparquet:n=!0}={}){if(!e||!(e.byteLength>=0))throw new Error("parquet expected AsyncBuffer");let i=Math.max(0,e.byteLength-r),o=await e.slice(i,e.byteLength),f=new DataView(o);if(f.getUint32(o.byteLength-4,!0)!==827474256)throw new Error("parquet file invalid (footer != PAR1)");let s=f.getUint32(o.byteLength-8,!0);if(s>e.byteLength-8)throw new Error(`parquet metadata length ${s} exceeds available buffer ${e.byteLength-8}`);if(s+8>r){let l=e.byteLength-s-8,d=await e.slice(l,i),c=new ArrayBuffer(s+8),a=new Uint8Array(c);return a.set(new Uint8Array(d)),a.set(new Uint8Array(o),i-l),re(c,{parsers:t,geoparquet:n})}else return re(o,{parsers:t,geoparquet:n})}function re(e,{parsers:t,geoparquet:r=!0}={}){if(!(e instanceof ArrayBuffer))throw new Error("parquet expected ArrayBuffer");let n=new DataView(e),i={...M,...t};if(n.byteLength<8)throw new Error("parquet file is too short");if(n.getUint32(n.byteLength-4,!0)!==827474256)throw new Error("parquet file invalid (footer != PAR1)");let o=n.byteLength-8,f=n.getUint32(o,!0);if(f>n.byteLength-8)throw new Error(`parquet metadata length ${f} exceeds available buffer ${n.byteLength-8}`);let s=o-f,d=N({view:n,offset:s}),c=d.field_1,a=d.field_2.map((h)=>({type:Be[h.field_1],type_length:h.field_2,repetition_type:ot[h.field_3],name:P(h.field_4),num_children:h.field_5,converted_type:ft[h.field_6],scale:h.field_7,precision:h.field_8,field_id:h.field_9,logical_type:un(h.field_10)})),u=a.filter((h)=>h.type),m=d.field_3,p=d.field_4.map((h)=>({columns:h.field_1.map((_,w)=>({file_path:P(_.field_1),file_offset:_.field_2,meta_data:_.field_3&&{type:Be[_.field_3.field_1],encodings:_.field_3.field_2?.map((A)=>O[A]),path_in_schema:_.field_3.field_3.map(P),codec:st[_.field_3.field_4],num_values:_.field_3.field_5,total_uncompressed_size:_.field_3.field_6,total_compressed_size:_.field_3.field_7,key_value_metadata:_.field_3.field_8?.map((A)=>({key:P(A.field_1),value:P(A.field_2)})),data_page_offset:_.field_3.field_9,index_page_offset:_.field_3.field_10,dictionary_page_offset:_.field_3.field_11,statistics:dn(_.field_3.field_12,u[w],i),encoding_stats:_.field_3.field_13?.map((A)=>({page_type:de[A.field_1],encoding:O[A.field_2],count:A.field_3})),bloom_filter_offset:_.field_3.field_14,bloom_filter_length:_.field_3.field_15,size_statistics:_.field_3.field_16&&{unencoded_byte_array_data_bytes:_.field_3.field_16.field_1,repetition_level_histogram:_.field_3.field_16.field_2,definition_level_histogram:_.field_3.field_16.field_3},geospatial_statistics:_.field_3.field_17&&{bbox:_.field_3.field_17.field_1&&{xmin:_.field_3.field_17.field_1.field_1,xmax:_.field_3.field_17.field_1.field_2,ymin:_.field_3.field_17.field_1.field_3,ymax:_.field_3.field_17.field_1.field_4,zmin:_.field_3.field_17.field_1.field_5,zmax:_.field_3.field_17.field_1.field_6,mmin:_.field_3.field_17.field_1.field_7,mmax:_.field_3.field_17.field_1.field_8},geospatial_types:_.field_3.field_17.field_2}},offset_index_offset:_.field_4,offset_index_length:_.field_5,column_index_offset:_.field_6,column_index_length:_.field_7,crypto_metadata:_.field_8,encrypted_column_metadata:_.field_9})),total_byte_size:h.field_2,num_rows:h.field_3,sorting_columns:h.field_4?.map((_)=>({column_idx:_.field_1,descending:_.field_2,nulls_first:_.field_3})),file_offset:h.field_5,total_compressed_size:h.field_6,ordinal:h.field_7})),g=d.field_5?.map((h)=>({key:P(h.field_1),value:P(h.field_2)})),y=P(d.field_6);return r&&ht(a,g),{version:c,schema:a,num_rows:m,row_groups:p,key_value_metadata:g,created_by:y,metadata_length:f}}function R({schema:e}){return _e(e,[])[0]}function un(e){return e?.field_1?{type:"STRING"}:e?.field_2?{type:"MAP"}:e?.field_3?{type:"LIST"}:e?.field_4?{type:"ENUM"}:e?.field_5?{type:"DECIMAL",scale:e.field_5.field_1,precision:e.field_5.field_2}:e?.field_6?{type:"DATE"}:e?.field_7?{type:"TIME",isAdjustedToUTC:e.field_7.field_1,unit:gt(e.field_7.field_2)}:e?.field_8?{type:"TIMESTAMP",isAdjustedToUTC:e.field_8.field_1,unit:gt(e.field_8.field_2)}:e?.field_10?{type:"INTEGER",bitWidth:e.field_10.field_1,isSigned:e.field_10.field_2}:e?.field_11?{type:"NULL"}:e?.field_12?{type:"JSON"}:e?.field_13?{type:"BSON"}:e?.field_14?{type:"UUID"}:e?.field_15?{type:"FLOAT16"}:e?.field_16?{type:"VARIANT",specification_version:e.field_16.field_1}:e?.field_17?{type:"GEOMETRY",crs:P(e.field_17.field_1)}:e?.field_18?{type:"GEOGRAPHY",crs:P(e.field_18.field_1),algorithm:lt[e.field_18.field_2]}:e}function gt(e){if(e.field_1)return"MILLIS";if(e.field_2)return"MICROS";if(e.field_3)return"NANOS";throw new Error("parquet time unit required")}function dn(e,t,r){return e&&{max:Y(e.field_1,t,r),min:Y(e.field_2,t,r),null_count:e.field_3,distinct_count:e.field_4,max_value:Y(e.field_5,t,r),min_value:Y(e.field_6,t,r),is_max_value_exact:e.field_7,is_min_value_exact:e.field_8}}function Y(e,t,r){let{type:n,converted_type:i,logical_type:o}=t;if(e===void 0)return e;if(n==="BOOLEAN")return e[0]===1;if(n==="BYTE_ARRAY")return r.stringFromBytes(e);let f=new DataView(e.buffer,e.byteOffset,e.byteLength);if(n==="FLOAT"&&f.byteLength===4)return f.getFloat32(0,!0);if(n==="DOUBLE"&&f.byteLength===8)return f.getFloat64(0,!0);if(n==="INT32"&&i==="DECIMAL"&&f.byteLength===4)return f.getInt32(0,!0)*10**-(t.scale||0);if(n==="INT64"&&i==="DECIMAL"&&f.byteLength===8)return Number(f.getBigInt64(0,!0))*10**-(t.scale||0);if(n==="INT32"&&i==="DATE")return r.dateFromDays(f.getInt32(0,!0));if(n==="INT64"&&i==="TIMESTAMP_MILLIS")return r.timestampFromMilliseconds(f.getBigInt64(0,!0));if(n==="INT64"&&i==="TIMESTAMP_MICROS")return r.timestampFromMicroseconds(f.getBigInt64(0,!0));if(n==="INT64"&&o?.type==="TIMESTAMP"&&o?.unit==="NANOS")return r.timestampFromNanoseconds(f.getBigInt64(0,!0));if(n==="INT64"&&o?.type==="TIMESTAMP"&&o?.unit==="MICROS")return r.timestampFromMicroseconds(f.getBigInt64(0,!0));if(n==="INT64"&&o?.type==="TIMESTAMP")return r.timestampFromMilliseconds(f.getBigInt64(0,!0));let s=i?.startsWith("UINT_")||o?.type==="INTEGER"&&!o.isSigned;return n==="INT32"&&s&&f.byteLength===4?f.getUint32(0,!0):n==="INT64"&&s&&f.byteLength===8?f.getBigUint64(0,!0):n==="INT32"&&f.byteLength===4?f.getInt32(0,!0):n==="INT64"&&f.byteLength===8?f.getBigInt64(0,!0):i==="DECIMAL"?Me(e)*10**-(t.scale||0):o?.type==="FLOAT16"?Ue(e):o?.type==="UUID"?r.uuidFromBytes(e):e}function yt(e,t,r=void 0){let n={...M,...r},i=N(e);return{null_pages:i.field_1,min_values:i.field_2.map((o)=>Y(o,t,n)),max_values:i.field_3.map((o)=>Y(o,t,n)),boundary_order:at[i.field_4],null_counts:i.field_5,repetition_level_histograms:i.field_6,definition_level_histograms:i.field_7}}function ie(e){let t=N(e);return{page_locations:t.field_1.map((r)=>({offset:r.field_1,compressed_page_size:r.field_2,first_row_index:r.field_3})),unencoded_byte_array_data_bytes:t.field_2}}var b=0xffffffffffffffffn,j=0x9e3779b185ebca87n,oe=0xc2b2ae3d27d4eb4fn,wt=0x165667b19e3779f9n,Et=0x85ebca77c2b2ae63n,At=0x27d4eb2f165667c5n;function $(e,t){return(e<<t|e>>64n-t)&b}function K(e,t){return e=e+t*oe&b,e=$(e,31n),e*j&b}function ye(e,t){return e^=K(0n,t),e*j+Et&b}function D(e,t=0n){let r=new DataView(e.buffer,e.byteOffset,e.byteLength),n=e.byteLength,i=0,o;if(n>=32){let f=t+j+oe&b,s=t+oe&b,l=t,d=t-j&b;for(;i+32<=n;)f=K(f,r.getBigUint64(i,!0)),i+=8,s=K(s,r.getBigUint64(i,!0)),i+=8,l=K(l,r.getBigUint64(i,!0)),i+=8,d=K(d,r.getBigUint64(i,!0)),i+=8;o=$(f,1n)+$(s,7n)+$(l,12n)+$(d,18n)&b,o=ye(o,f),o=ye(o,s),o=ye(o,l),o=ye(o,d)}else o=t+At&b;for(o=o+BigInt(n)&b;i+8<=n;)o^=K(0n,r.getBigUint64(i,!0)),o=$(o,27n)*j+Et&b,i+=8;for(i+4<=n&&(o^=BigInt(r.getUint32(i,!0))*j&b,o=$(o,23n)*oe+wt&b,i+=4);i<n;)o^=BigInt(r.getUint8(i))*At&b,o=$(o,11n)*j&b,i+=1;return o^=o>>33n,o=o*oe&b,o^=o>>29n,o=o*wt&b,o^=o>>32n,o}var pn=new TextEncoder,mn=new Uint32Array([1203114875,1150766481,2284105051,2729912477,1884591559,770785867,2667333959,1550580529]);function _n(e,t){return Number((e>>32n)*BigInt(t)>>32n)}function hn(e){let t=new Uint32Array(8),r=Number(e&0xffffffffn)|0;for(let n=0;n<8;n++)t[n]=1<<(Math.imul(r,mn[n])>>>27);return t}function qe(e,t){let r=_n(t,e.length>>3)<<3,n=hn(t);for(let i=0;i<8;i++)if((e[r+i]&n[i])===0)return!1;return!0}function It(e){let t=N(e),r=t.field_1;if(typeof r!="number"||r<=0||r%32!==0||!t.field_2?.field_1||!t.field_3?.field_1||!t.field_4?.field_1)return;let{view:n,offset:i}=e;if(i+r>n.byteLength)throw new Error(`parquet bloom filter truncated: need ${r} bytes, have ${n.byteLength-i}`);let o=new Uint32Array(r>>2);for(let f=0;f<o.length;f++)o[f]=n.getUint32(i+f*4,!0);return e.offset=i+r,{numBytes:r,blocks:o}}function ke(e,t){if(e==null)return;let{type:r,converted_type:n,logical_type:i}=t;if(r==="BOOLEAN")return typeof e!="boolean"?void 0:D(new Uint8Array([e?1:0]));if(r==="FLOAT"){if(typeof e!="number")return;let o=new ArrayBuffer(4);return new DataView(o).setFloat32(0,e,!0),D(new Uint8Array(o))}if(r==="DOUBLE"){if(typeof e!="number")return;let o=new ArrayBuffer(8);return new DataView(o).setFloat64(0,e,!0),D(new Uint8Array(o))}if(r==="INT32"){if(n==="DATE"||n==="DECIMAL"||n==="TIME_MILLIS"||i?.type==="DATE"||i?.type==="TIME"||i?.type==="DECIMAL"||typeof e!="number"||!Number.isInteger(e))return;let o=new ArrayBuffer(4);return new DataView(o).setInt32(0,e|0,!0),D(new Uint8Array(o))}if(r==="INT64"){if(n==="TIMESTAMP_MILLIS"||n==="TIMESTAMP_MICROS"||n==="TIME_MICROS"||n==="DECIMAL"||i?.type==="TIMESTAMP"||i?.type==="TIME"||i?.type==="DECIMAL")return;let o;if(typeof e=="bigint")o=e;else if(typeof e=="number"&&Number.isSafeInteger(e))o=BigInt(e);else return;let f=new ArrayBuffer(8);return new DataView(f).setBigUint64(0,BigInt.asUintN(64,o),!0),D(new Uint8Array(f))}if(r==="BYTE_ARRAY")return n==="JSON"||n==="BSON"||n==="DECIMAL"||i?.type==="JSON"||i?.type==="BSON"||i?.type==="VARIANT"||i?.type==="GEOMETRY"||i?.type==="GEOGRAPHY"?void 0:typeof e=="string"?D(pn.encode(e)):e instanceof Uint8Array?D(e):void 0;if(r==="FIXED_LEN_BYTE_ARRAY")return n==="DECIMAL"||n==="INTERVAL"||i?.type==="DECIMAL"||i?.type==="UUID"||i?.type==="FLOAT16"||i?.type==="GEOMETRY"||i?.type==="GEOGRAPHY"?void 0:e instanceof Uint8Array?D(e):void 0}function xt(e){let t=new Set;return Fe(e,t),t}function Fe(e,t){if(e){if("$and"in e&&Array.isArray(e.$and)){for(let r of e.$and)Fe(r,t);return}if("$or"in e&&Array.isArray(e.$or)){for(let r of e.$or)Fe(r,t);return}if(!("$nor"in e))for(let[r,n]of Object.entries(e))r.startsWith("$")||(typeof n=="object"&&n!==null&&!Array.isArray(n)?("$eq"in n||"$in"in n)&&t.add(r):t.add(r))}}function Ye(e,t){for(let n=0;n<t.length;n+=1e4)e.push(...t.slice(n,n+1e4))}function T(e,t,r=!0){if(r?e===t:e==t)return!0;if(!e||!t||typeof e!="object"||typeof t!="object")return!1;if(e instanceof Uint8Array&&t instanceof Uint8Array){if(e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]!==t[i])return!1;return!0}if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&e.getTime()===t.getTime();if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(!T(e[i],t[i],r))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let i of n)if(!T(e[i],t[i],r))return!1;return!0}function Ge(e){if(!e)return[];if(e.length===1)return e[0];let t=[];for(let r of e)Ye(t,r);return t}var bt=new TextEncoder;function J(e){if(!e)return[];let t=[];return"$and"in e&&Array.isArray(e.$and)?t.push(...e.$and.flatMap(J)):"$or"in e&&Array.isArray(e.$or)?t.push(...e.$or.flatMap(J)):"$nor"in e&&Array.isArray(e.$nor)?t.push(...e.$nor.flatMap(J)):t.push(...Object.keys(e)),[...new Set(t)]}function Ae(e){return[...new Set(J(e).map((t)=>t.split(".")[0]))]}function F(e,t,r=!0){return"$and"in t&&Array.isArray(t.$and)?t.$and.every((n)=>F(e,n,r)):"$or"in t&&Array.isArray(t.$or)?t.$or.some((n)=>F(e,n,r)):"$nor"in t&&Array.isArray(t.$nor)?!t.$nor.some((n)=>F(e,n,r)):Object.entries(t).every(([n,i])=>{let o=wn(e,n);return typeof i!="object"||i===null||Array.isArray(i)?T(o,i,r):Object.entries(i||{}).every(([f,s])=>f==="$gt"?o!=null&&o>s:f==="$gte"?o!=null&&o>=s:f==="$lt"?o!=null&&o<s:f==="$lte"?o!=null&&o<=s:f==="$eq"?T(o,s,r):f==="$ne"?!T(o,s,r):f==="$in"?Array.isArray(s)&&vt(o,s,r):f==="$nin"?Array.isArray(s)&&!vt(o,s,r):f==="$not"?!F({value:o},{value:s},r):!0)})}function vt(e,t,r){return t.some((n)=>T(e,n,r)||Array.isArray(e)&&e.some((i)=>T(i,n,r)))}function Q({rowGroup:e,physicalColumns:t,filter:r,strict:n=!0,bloomFilters:i,schemaElements:o}){if(!r)return!1;if("$and"in r&&Array.isArray(r.$and))return r.$and.some((f)=>Q({rowGroup:e,physicalColumns:t,filter:f,strict:n,bloomFilters:i,schemaElements:o}));if("$or"in r&&Array.isArray(r.$or))return r.$or.every((f)=>Q({rowGroup:e,physicalColumns:t,filter:f,strict:n,bloomFilters:i,schemaElements:o}));if("$nor"in r&&Array.isArray(r.$nor))return!1;for(let[f,s]of Object.entries(r)){let l=t.indexOf(f);if(l===-1)continue;let d=e.columns[l].meta_data?.statistics,{min:c,max:a,min_value:u,max_value:m,null_count:p}=d||{},g=u!==void 0?u:c,y=m!==void 0?m:a,h=g!==void 0&&y!==void 0,_=i?.[f],w=o?.[f],A=F({value:null},{value:s},n)&&(p===void 0||p>0);if(h&&!A&&Lt(s,g,y,n,w))return!0;for(let[I,x]of Object.entries(s||{}))if(_&&w){if(I==="$eq"){let E=ke(x,w);if(E!==void 0&&!qe(_.blocks,E))return!0}if(I==="$in"&&Array.isArray(x)&&x.length>0){let E=!0;for(let L of x){let v=ke(L,w);if(v===void 0||qe(_.blocks,v)){E=!1;break}}if(E)return!0}}}return!1}function Lt(e,t,r,n,i){if(t===void 0||r===void 0)return!1;let o=i?.type==="FLOAT"||i?.type==="DOUBLE"||i?.logical_type?.type==="FLOAT16";for(let[f,s]of Object.entries(e||{})){let l=Z(t,s,n,i),d=Z(r,s,n,i),a=!(t instanceof Uint8Array||r instanceof Uint8Array)&&(i?.type!=="BYTE_ARRAY"||typeof s=="string"&&[...s].every((u)=>u.charCodeAt(0)<=127));if(f==="$gt"&&a&&d!==void 0&&d<=0||f==="$gte"&&a&&d!==void 0&&d<0||f==="$lt"&&a&&l!==void 0&&l>=0||f==="$lte"&&a&&l!==void 0&&l>0)return!0;if(f==="$eq"){let u=Z(s,t,n,i),m=Z(s,r,n,i);if(u!==void 0&&u<0||m!==void 0&&m>0)return!0}if(f==="$ne"&&!o&&T(t,r,n)&&T(t,s,n)||f==="$in"&&Array.isArray(s)&&s.every((u)=>{let m=Z(u,t,n,i),p=Z(u,r,n,i);return m!==void 0&&m<0||p!==void 0&&p>0})||f==="$nin"&&!o&&Array.isArray(s)&&T(t,r,n)&&s.some((u)=>T(t,u,n)))return!0}return!1}function Z(e,t,r,n){if(n?.type==="BYTE_ARRAY")return typeof e!="string"||typeof t!="string"?void 0:Tt(bt.encode(e),bt.encode(t));if(e instanceof Uint8Array||t instanceof Uint8Array)return!(e instanceof Uint8Array)||!(t instanceof Uint8Array)?void 0:Tt(e,t);if(e<t)return-1;if(e>t)return 1;if(T(e,t,r))return 0}function Tt(e,t){let r=Math.min(e.length,t.length);for(let n=0;n<r;n++){if(e[n]<t[n])return-1;if(e[n]>t[n])return 1}return e.length<t.length?-1:e.length>t.length?1:0}function gn(e,t){return F({value:null},{value:e},t)}function we(e,t,r,n=!0){if(!e)return;if("$and"in e&&Array.isArray(e.$and)){let o;for(let f of e.$and)o=Rt(o,we(f,t,r,n));return o}if("$or"in e&&Array.isArray(e.$or)){let o=[];for(let f of e.$or){let s=we(f,t,r,n);if(!s)return;o=yn(o,s)}return o}if("$nor"in e&&Array.isArray(e.$nor))return;let i;for(let[o,f]of Object.entries(e)){let s=t[o];if(!s)continue;let l=gn(f,n),d=[];for(let c=0;c<s.pageStarts.length;c++){let a=s.pageStarts[c],u=c+1<s.pageStarts.length?s.pageStarts[c+1]:r,m=s.nullCounts?.[c],p=l&&(m===void 0||m>0);if(!(!s.nullPages[c]&&!p&&Lt(f,s.minValues[c],s.maxValues[c],n,s.element))){let y=d[d.length-1];y&&y[1]===a?y[1]=u:d.push([a,u])}}i=Rt(i,d)}return i}function Rt(e,t){if(!e)return t;if(!t)return e;let r=[],n=0,i=0;for(;n<e.length&&i<t.length;){let o=Math.max(e[n][0],t[i][0]),f=Math.min(e[n][1],t[i][1]);o<f&&r.push([o,f]),e[n][1]<t[i][1]?n++:i++}return r}function yn(e,t){let r=[],n=0,i=0;for(;n<e.length||i<t.length;){let o=i>=t.length||n<e.length&&e[n][0]<=t[i][0]?e[n++]:t[i++],f=r[r.length-1];f&&o[0]<=f[1]?f[1]=Math.max(f[1],o[1]):r.push([o[0],o[1]])}return r}function wn(e,t){let r=e;for(let n of t.split("."))r=r?.[n];return r}var An=1<<21;function St(e){let{metadata:t,rowStart:r=0,columns:n,useOffsetIndex:i=!1}=e;if(!t)throw new Error("parquetPlan requires metadata");let o=[],f=[],s=[],l=Nt(e);for(let d of l.groups){let c=Pt({...d,columns:n,useOffsetIndex:i});o.push(...c.groups),f.push(...c.fetches),s.push(...c.indexes)}return f.push(...s),{metadata:t,rowStart:r,rowEnd:l.rowEnd,columns:n,fetches:f,groups:o}}function Nt({metadata:e,rowStart:t=0,rowEnd:r=1/0,columns:n,filter:i,filterStrict:o=!0,bloomFiltersByGroup:f,schemaElements:s,pageRangesByGroup:l,pageLocationsByGroup:d}){if(!e)throw new Error("parquetPlan requires metadata");let c=R(e),a=he(c),u=i?{...Ut(c),...s}:s,m=[],p=0;for(let g=0;g<e.row_groups.length;g++){let y=e.row_groups[g],h=Number(y.num_rows),_=p+h;if(h>0&&_>t&&p<r&&!Q({rowGroup:y,physicalColumns:a,filter:i,strict:o,bloomFilters:f?.[g],schemaElements:u})){let w=Math.max(t-p,0),A=Math.min(r-p,h),I=l?.[g],x=d?.[g],E=I?I.map(([L,v])=>[Math.max(L,w),Math.min(v,A)]).filter(([L,v])=>L<v):[[w,A]];E.length>1&&(E=y.columns.every((v)=>{let q=v.meta_data?.path_in_schema[0],z=v.meta_data?.path_in_schema.join(".");return n&&q&&!n.includes(q)?!0:!!(v.offset_index_offset&&v.offset_index_length)||!!(z&&x?.[z])})?En(E,y,n,x):[[E[0][0],E[E.length-1][1]]]),E.length&&m.push({rowGroup:y,groupIndex:g,groupStart:p,groupRows:h,ranges:E,pageRanges:I,pageLocations:x})}p=_}return{groups:m,rowEnd:isFinite(r)?r:p}}function Pt({rowGroup:e,groupStart:t,groupRows:r,ranges:n,columns:i,useOffsetIndex:o=!1,pageRanges:f,pageLocations:s}){let l=[],d=[],c=[],a=n.length>1||n[0][0]>0||n[0][1]<r;for(let p of e.columns){let g=p.meta_data;if(p.file_path)throw new Error("parquet file_path not supported");if(!g)throw new Error("parquet column metadata is undefined");if(i&&!i.includes(g.path_in_schema[0]))continue;let y=g.dictionary_page_offset||g.data_page_offset,h=Number(y),_=Number(y+g.total_compressed_size),w=s?.[g.path_in_schema.join(".")];if(w&&a)l.push({columnMetadata:g,pageLocations:w,range:{startByte:h,endByte:_}});else if((o||f)&&p.offset_index_offset&&p.offset_index_length&&a){let A=Number(p.offset_index_offset);l.push({columnMetadata:g,offsetIndex:{startByte:A,endByte:A+p.offset_index_length},range:{startByte:Number(y),endByte:_}})}else l.push({columnMetadata:g,range:{startByte:h,endByte:_}})}let u;for(let p of l)"pageLocations"in p||("offsetIndex"in p?c.push(p.offsetIndex):i?d.push(p.range):u&&p.range.endByte-u.startByte<=An?u.endByte=p.range.endByte:(u&&d.push(u),u={...p.range}));return u&&d.push(u),{groups:n.map(([p,g])=>({chunks:l,rowGroup:e,groupStart:t,groupRows:r,selectStart:p,selectEnd:g})),fetches:d,indexes:c}}function En(e,t,r,n){let i=t.columns.filter((f)=>!r||r.includes(f.meta_data?.path_in_schema[0]||"")).map((f)=>n?.[f.meta_data?.path_in_schema.join(".")||""]),o=[];for(let f of e){let s=o[o.length-1],l=s&&i.some((d)=>{if(!d)return!0;let c=Bt(s,d,Number(t.num_rows)),a=Bt(f,d,Number(t.num_rows));return c[0]<=a[1]&&a[0]<=c[1]});s&&l?s[1]=f[1]:o.push([...f])}return o}function Bt([e,t],r,n){let i=1/0,o=-1/0;for(let f=0;f<r.length;f++){let s=Number(r[f].first_row_index);(f+1<r.length?Number(r[f+1].first_row_index):n)>e&&s<t&&(i=Math.min(i,f),o=f)}return[i,o]}async function Ot({file:e,metadata:t,filter:r,filterStrict:n=!0}){let i=t.row_groups.map(()=>({})),o=xt(r);if(o.size===0)return i;let f=he(R(t)),s=[];return t.row_groups.forEach((l,d)=>{if(!Q({rowGroup:l,physicalColumns:f,filter:r,strict:n}))for(let c of o){let a=f.indexOf(c);if(a===-1)continue;let u=l.columns[a]?.meta_data;if(!u?.bloom_filter_offset||!u.bloom_filter_length)continue;let m=Number(u.bloom_filter_offset),p=m+u.bloom_filter_length;s.push((async()=>{let g=await e.slice(m,p),y=It({view:new DataView(g),offset:0});y&&(i[d][c]=y)})())}}),s.length&&await Promise.all(s),i}async function Mt({file:e,metadata:t,filter:r,filterStrict:n=!0,rowStart:i=0,rowEnd:o=1/0,columns:f,bloomFiltersByGroup:s,schemaElements:l,parsers:d}){let c=t.row_groups.map(()=>{}),a=t.row_groups.map(()=>({}));if(r&&"$nor"in r&&Array.isArray(r.$nor))return{pageRangesByGroup:c,pageLocationsByGroup:a};let u=J(r);if(!u.length)return{pageRangesByGroup:c,pageLocationsByGroup:a};let m=R(t),p=he(m),g={...Ut(m),...l},y=[],h=[],_=[],w=0;if(t.row_groups.forEach((A,I)=>{let x=Number(A.num_rows),E=w+x,L=x>0&&E>i&&w<o;if(w=E,!L||Q({rowGroup:A,physicalColumns:p,filter:r,strict:n,bloomFilters:s?.[I],schemaElements:g}))return;let v={},q=0,z=new Set,nt=!1;for(let B of u){let W=p.indexOf(B);if(W===-1)continue;let S=A.columns[W];if(!S?.meta_data||!S.column_index_offset||!S.column_index_length||!S.offset_index_offset||!S.offset_index_length)continue;let k=g[B];if(!k)continue;nt=!0,z.add(B);let H=Number(S.column_index_offset),te=Number(S.offset_index_offset),le=H+S.column_index_length,ce=te+S.offset_index_length;y.push({startByte:H,endByte:le},{startByte:te,endByte:ce}),q++,h.push(async (rt)=>{let[Jt,Qt]=await Promise.all([rt.slice(H,le),rt.slice(te,ce)]),ue=yt({view:new DataView(Jt),offset:0},k,d),it=ie({view:new DataView(Qt),offset:0});a[I][B]=it.page_locations,v[B]={minValues:ue.min_values,maxValues:ue.max_values,nullPages:ue.null_pages,nullCounts:ue.null_counts,pageStarts:it.page_locations.map((Xt)=>Number(Xt.first_row_index)),element:k}})}if(nt)for(let B of A.columns){let W=B.meta_data;if(!W)continue;let S=W.path_in_schema[0],ae=W.path_in_schema.join(".");if(f&&!f.includes(S)||z.has(ae)||!B.offset_index_offset||!B.offset_index_length)continue;z.add(ae);let k=Number(B.offset_index_offset),H=k+B.offset_index_length;y.push({startByte:k,endByte:H}),q++,h.push(async (te)=>{let le=await te.slice(k,H),ce=ie({view:new DataView(le),offset:0});a[I][ae]=ce.page_locations})}q&&_.push({rgIdx:I,groupRows:x,columnPages:v})}),h.length){let A=je(e,{fetches:In(y)});await Promise.all(h.map((I)=>I(A)));for(let{rgIdx:I,groupRows:x,columnPages:E}of _)c[I]=we(r,E,x,n)}return{pageRangesByGroup:c,pageLocationsByGroup:a}}function In(e){let t=e.map((n)=>({...n})).sort((n,i)=>n.startByte-i.startByte||n.endByte-i.endByte),r=[];for(let n of t){let i=r[r.length-1];i&&n.startByte<=i.endByte?i.endByte=Math.max(i.endByte,n.endByte):r.push(n)}return r}function Ut(e){let t={};function r(n){if(n.children.length)for(let i of n.children)r(i);else t[n.path.join(".")]=n.element}return r(e),t}function je(e,{fetches:t}){let r=t.map(({startByte:n,endByte:i})=>e.slice(n,i));return{byteLength:e.byteLength,slice(n,i=e.byteLength){let o=t.findIndex(({startByte:f,endByte:s})=>f<=n&&i<=s);if(o<0)return e.slice(n,i);if(t[o].startByte!==n||t[o].endByte!==i){let f=n-t[o].startByte,s=i-t[o].startByte;return r[o]instanceof Promise?r[o].then((l)=>l.slice(f,s)):r[o].slice(f,s)}else return r[o]}}}var ze=new TextDecoder,Dt=new WeakMap;function We(e,t=M){if(Array.isArray(e))return e.map((r)=>We(r,t));if(typeof e!="object")return e;if("metadata"in e){let r=xn(e.metadata),n=e.typed_value&&Ee(e.typed_value,r,t),i=e.value&&fe(Ie(e.value),r,t);return n&&i?{...i,...n}:n??i}return e}function Ee(e,t,r){if(e instanceof Date)return e;if(e&&typeof e=="object"&&!Array.isArray(e)&&!(e instanceof Uint8Array)){if("typed_value"in e&&e.typed_value!==null&&e.typed_value!==void 0)return Ee(e.typed_value,t,r);if("value"in e&&e.value instanceof Uint8Array)return fe(Ie(e.value),t,r);if("typed_value"in e||"value"in e)return null;let n={};for(let[i,o]of Object.entries(e))t.dictionary.includes(i)&&(n[i]=Ee(o,t,r));return n}return e instanceof Uint8Array?fe(Ie(e),t,r):Array.isArray(e)?e.map((n)=>Ee(n,t,r)):e}function Ie(e){return{view:new DataView(e.buffer,e.byteOffset,e.byteLength),offset:0}}function xn(e){let t=Dt.get(e.buffer);t||(t=new Map,Dt.set(e.buffer,t));let r=`${e.byteOffset}:${e.byteLength}`,n=t.get(r);if(n)return n;let i=Ie(e),o=i.view.getUint8(i.offset++),f=o&15;if(f!==1)throw new Error(`parquet unsupported variant metadata version: ${f}`);let s=(o>>4&1)===1,l=(o>>6&3)+1,d=V(i,l),c=new Array(d+1);for(let p=0;p<c.length;p++)c[p]=V(i,l);let a=i.offset,u=new Array(d);for(let p=0;p<d;p++){let g=c[p],y=c[p+1],h=new Uint8Array(e.buffer,e.byteOffset+a+g,y-g);u[p]=ze.decode(h)}let m={dictionary:u,sorted:s};return t.set(r,m),m}function V(e,t){let r=0;for(let n=0;n<t;n++)r|=e.view.getUint8(e.offset+n)<<n*8;return e.offset+=t,r}function fe(e,t,r){let n=e.view.getUint8(e.offset++),i=n&3,o=n>>2;if(i===0)return bn(e,o,r);if(i===2)return vn(e,o,t,r);if(i===3)return Tn(e,o,t,r);let f=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,o);return e.offset+=o,ze.decode(f)}function bn(e,t,r){switch(t){case 0:return null;case 1:return!0;case 2:return!1;case 3:{let n=e.view.getInt8(e.offset);return e.offset+=1,n}case 4:{let n=e.view.getInt16(e.offset,!0);return e.offset+=2,n}case 5:{let n=e.view.getInt32(e.offset,!0);return e.offset+=4,n}case 6:{let n=e.view.getBigInt64(e.offset,!0);return e.offset+=8,n}case 7:{let n=e.view.getFloat64(e.offset,!0);return e.offset+=8,n}case 8:return Ve(e,4);case 9:return Ve(e,8);case 10:return Ve(e,16);case 11:{let n=e.view.getInt32(e.offset,!0);return e.offset+=4,r.dateFromDays(n)}case 12:case 13:{let n=e.view.getBigInt64(e.offset,!0);return e.offset+=8,r.timestampFromMicroseconds(n)}case 14:{let n=e.view.getFloat32(e.offset,!0);return e.offset+=4,n}case 15:return Ct(e);case 16:{let n=Ct(e);return ze.decode(n)}case 17:{let n=e.view.getBigInt64(e.offset,!0);return e.offset+=8,n}case 18:case 19:{let n=e.view.getBigInt64(e.offset,!0);return e.offset+=8,r.timestampFromNanoseconds(n)}case 20:{let n=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,16);e.offset+=16;let i=Array.from(n,(o)=>o.toString(16).padStart(2,"0")).join("");return`${i.slice(0,8)}-${i.slice(8,12)}-${i.slice(12,16)}-${i.slice(16,20)}-${i.slice(20)}`}default:throw new Error(`parquet unsupported variant primitive type: ${t}`)}}function vn(e,t,r,n){let i=(t&3)+1,o=(t>>2&3)+1,s=t>>4&1?V(e,4):e.view.getUint8(e.offset++),l=new Array(s);for(let a=0;a<s;a++)l[a]=V(e,o);let d=new Array(s+1);for(let a=0;a<d.length;a++)d[a]=V(e,i);let c={};for(let a=0;a<s;a++){let u=r.dictionary[l[a]],m={view:e.view,offset:e.offset+d[a]};c[u]=fe(m,r,n)}return e.offset+=d[d.length-1],c}function Tn(e,t,r,n){let i=t&3,o=t>>2&1,f=i+1,s=V(e,o?4:1),l=new Array(s+1);for(let a=0;a<l.length;a++)l[a]=V(e,f);let d=e.offset,c=new Array(s);for(let a=0;a<s;a++){let u={view:e.view,offset:d+l[a]};c[a]=fe(u,r,n)}return e.offset=d+l[l.length-1],c}function Ve(e,t){let r=e.view.getUint8(e.offset);e.offset+=1;let n;if(t===4)n=BigInt(e.view.getInt32(e.offset,!0)),e.offset+=4;else if(t===8)n=e.view.getBigInt64(e.offset,!0),e.offset+=8;else{let i=e.view.getBigUint64(e.offset,!0);n=e.view.getBigInt64(e.offset+8,!0)<<64n|i,e.offset+=16}return Number(n)*10**-r}function Ct(e){let t=e.view.getUint32(e.offset,!0);e.offset+=4;let r=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,t);return e.offset+=t,r}function He(e,t,r,n,i){let o=ne(i);if(!t?.length&&!r.length){if(!o||!n.length)return n;t=new Array(n.length).fill(o)}let f=t?.length||r.length,s=i.map(({element:p})=>p.repetition_type),l=0,d=[e],c=e,a=0,u=0,m=0;if(r[0])for(;a<s.length-2&&m<r[0];)a++,s[a]!=="REQUIRED"&&(c=c.at(-1),d.push(c),u++),s[a]==="REPEATED"&&m++;for(let p=0;p<f;p++){let g=t?.length?t[p]:o,y=r[p];for(;a&&(y<m||s[a]!=="REPEATED");)s[a]!=="REQUIRED"&&(d.pop(),u--),s[a]==="REPEATED"&&m--,a--;for(c=d.at(-1);(a<s.length-2||s[a+1]==="REPEATED")&&(u<g||s[a+1]==="REQUIRED");){if(a++,s[a]!=="REQUIRED"){let h=[];c.push(h),c=h,d.push(h),u++}s[a]==="REPEATED"&&m++}g===o?c.push(n[l++]):a===s.length-2?c.push(null):c.push([])}if(!e.length)for(let p=0;p<o;p++){let g=[];c.push(g),c=g}return e}function X(e,t,r,n=0){let i=t.path.join("."),o=t.element.repetition_type==="OPTIONAL",f=o?n+1:n;if(pt(t)){let s=t.children[0],l=f;s.children.length===1&&(s=s.children[0],l++),X(e,s,r,l);let d=s.path.join("."),c=e.get(d);if(!c)throw new Error("parquet list column missing values");o&&xe(c,n),e.set(i,c),e.delete(d);return}if(mt(t)){let s=t.children[0].element.name;X(e,t.children[0].children[0],r,f+1),X(e,t.children[0].children[1],r,f+1);let l=e.get(`${i}.${s}.key`),d=e.get(`${i}.${s}.value`);if(!l)throw new Error("parquet map column missing keys");if(!d)throw new Error("parquet map column missing values");if(l.length!==d.length)throw new Error("parquet map column key/value length mismatch");let c=$t(l,d,f);o&&xe(c,n),e.delete(`${i}.${s}.key`),e.delete(`${i}.${s}.value`),e.set(i,c);return}if(t.children.length){let s=t.element.repetition_type==="REQUIRED"?n:n+1,l={};for(let c of t.children){X(e,c,r,s);let a=e.get(c.path.join("."));if(!a)throw new Error("parquet struct missing child data");l[c.element.name]=a}for(let c of t.children)e.delete(c.path.join("."));let d=Ft(l,s);t.element.logical_type?.type==="VARIANT"&&(d=We(d,r)),o&&xe(d,n),e.set(i,d)}}function xe(e,t){for(let r=0;r<e.length;r++)t?xe(e[r],t-1):e[r]=e[r][0]}function $t(e,t,r){let n=[];for(let i=0;i<e.length;i++)if(r)n.push($t(e[i],t[i],r-1));else if(e[i]){let o={};for(let f=0;f<e[i].length;f++){let s=t[i][f];o[e[i][f]]=s===void 0?null:s}n.push(o)}else n.push(void 0);return n}function Ft(e,t){let r=Object.keys(e),n=e[r[0]]?.length,i=[];for(let o=0;o<n;o++){let f={};for(let s of r){if(e[s].length!==n)throw new Error("parquet struct parsing error");f[s]=e[s][o]}t?i.push(Ft(f,t-1)):i.push(f)}return i}function ee(e,t,r){let n=r instanceof Int32Array,i=U(e),o=U(e);U(e);let f=ge(e),s=0;r[s++]=n?Number(f):f;let l=i/o;for(;s<t;){let d=ge(e),c=new Uint8Array(o);for(let a=0;a<o;a++)c[a]=e.view.getUint8(e.offset++);for(let a=0;a<o&&s<t;a++){let u=BigInt(c[a]);if(u){let m=0n,p=l,g=(1n<<u)-1n;for(;p&&s<t;){let y=BigInt(e.view.getUint8(e.offset))>>m&g;for(m+=u;m>=8;)m-=8n,e.offset++,m&&(y|=BigInt(e.view.getUint8(e.offset))<<u-m&g);let h=d+y;f+=h,r[s++]=n?Number(f):f,p--}p&&(e.offset+=Math.ceil((p*Number(u)+Number(m))/8))}else for(let m=0;m<l&&s<t;m++)f+=d,r[s++]=n?Number(f):f}}}function Ke(e,t,r){let n=new Int32Array(t);ee(e,t,n);for(let i=0;i<t;i++)r[i]=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,n[i]),e.offset+=n[i]}function qt(e,t,r){let n=new Int32Array(t);ee(e,t,n);let i=new Int32Array(t);ee(e,t,i);for(let o=0;o<t;o++){let f=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,i[o]);n[o]?(r[o]=new Uint8Array(n[o]+i[o]),r[o].set(r[o-1].subarray(0,n[o])),r[o].set(f,n[o])):r[o]=f,e.offset+=i[o]}}function C(e,t,r,n){n===void 0&&(n=e.view.getUint32(e.offset,!0),e.offset+=4);let i=e.offset,o=0;for(;o<r.length;){let f=U(e);if(f&1)o=Ln(e,f,t,r,o);else{let s=f>>>1;Rn(e,s,t,r,o),o+=s}}e.offset=i+n}function Rn(e,t,r,n,i){let o=r+7>>3,f=0;for(let s=0;s<o;s++)f|=e.view.getUint8(e.offset++)<<(s<<3);for(let s=0;s<t;s++)n[i+s]=f}function Ln(e,t,r,n,i){let o=t>>1<<3,f=(1<<r)-1,s=0;if(e.offset<e.view.byteLength)s=e.view.getUint8(e.offset++);else if(f)throw new Error(`parquet bitpack offset ${e.offset} out of range`);let l=8,d=0;for(;o;)d>8?(d-=8,l-=8,s>>>=8):l-d<r?(s|=e.view.getUint8(e.offset)<<l,e.offset++,l+=8):(i<n.length&&(n[i++]=s>>d&f),o--,d+=r);return i}function Ze(e,t,r,n){let i=Bn(r,n),o=new Uint8Array(t*i);for(let f=0;f<i;f++)for(let s=0;s<t;s++)o[s*i+f]=e.view.getUint8(e.offset++);if(r==="FLOAT")return new Float32Array(o.buffer);if(r==="DOUBLE")return new Float64Array(o.buffer);if(r==="INT32")return new Int32Array(o.buffer);if(r==="INT64")return new BigInt64Array(o.buffer);if(r==="FIXED_LEN_BYTE_ARRAY"){let f=new Array(t);for(let s=0;s<t;s++)f[s]=o.subarray(s*i,(s+1)*i);return f}throw new Error(`parquet byte_stream_split unsupported type: ${r}`)}function Bn(e,t){switch(e){case"INT32":case"FLOAT":return 4;case"INT64":case"DOUBLE":return 8;case"FIXED_LEN_BYTE_ARRAY":if(!t)throw new Error("parquet byteWidth missing type_length");return t;default:throw new Error(`parquet unsupported type: ${e}`)}}function se(e,t,r,n){if(r===0)return[];if(t==="BOOLEAN")return Sn(e,r);if(t==="INT32")return Nn(e,r);if(t==="INT64")return Pn(e,r);if(t==="INT96")return On(e,r);if(t==="FLOAT")return Mn(e,r);if(t==="DOUBLE")return Un(e,r);if(t==="BYTE_ARRAY")return Dn(e,r);if(t==="FIXED_LEN_BYTE_ARRAY"){if(!n)throw new Error("parquet missing fixed length");return Cn(e,r,n)}else throw new Error(`parquet unhandled type: ${t}`)}function Sn(e,t){let r=new Array(t);for(let n=0;n<t;n++){let i=e.offset+(n/8|0),o=n%8,f=e.view.getUint8(i);r[n]=(f&1<<o)!==0}return e.offset+=Math.ceil(t/8),r}function Nn(e,t){let r=(e.view.byteOffset+e.offset)%4?new Int32Array(be(e.view.buffer,e.view.byteOffset+e.offset,t*4)):new Int32Array(e.view.buffer,e.view.byteOffset+e.offset,t);return e.offset+=t*4,r}function Pn(e,t){let r=(e.view.byteOffset+e.offset)%8?new BigInt64Array(be(e.view.buffer,e.view.byteOffset+e.offset,t*8)):new BigInt64Array(e.view.buffer,e.view.byteOffset+e.offset,t);return e.offset+=t*8,r}function On(e,t){let r=new Array(t);for(let n=0;n<t;n++){let i=e.view.getBigInt64(e.offset+n*12,!0),o=e.view.getInt32(e.offset+n*12+8,!0);r[n]=BigInt(o)<<64n|i}return e.offset+=t*12,r}function Mn(e,t){let r=(e.view.byteOffset+e.offset)%4?new Float32Array(be(e.view.buffer,e.view.byteOffset+e.offset,t*4)):new Float32Array(e.view.buffer,e.view.byteOffset+e.offset,t);return e.offset+=t*4,r}function Un(e,t){let r=(e.view.byteOffset+e.offset)%8?new Float64Array(be(e.view.buffer,e.view.byteOffset+e.offset,t*8)):new Float64Array(e.view.buffer,e.view.byteOffset+e.offset,t);return e.offset+=t*8,r}function Dn(e,t){let r=new Array(t);for(let n=0;n<t;n++){let i=e.view.getUint32(e.offset,!0);e.offset+=4,r[n]=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,i),e.offset+=i}return r}function Cn(e,t,r){let n=new Array(t);for(let i=0;i<t;i++)n[i]=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,r),e.offset+=r;return n}function be(e,t,r){let n=new ArrayBuffer(r);return new Uint8Array(n).set(new Uint8Array(e,t,r)),n}var $n=[0,255,65535,16777215,4294967295];function kt(e,t,r,n,i){for(let o=0;o<i;o++)r[n+o]=e[t+o]}function Yt(e,t){let r=e.byteLength,n=t.byteLength,i=0,o=0;for(;i<r;){let f=e[i];if(i++,f<128)break}if(n&&i>=r)throw new Error("invalid snappy length header");for(;i<r;){let f=e[i],s=0;if(i++,i>=r)throw new Error("missing eof marker");if((f&3)===0){let l=(f>>>2)+1;if(l>60){if(i+3>=r)throw new Error("snappy error literal pos + 3 >= inputLength");let d=l-60;l=e[i]+(e[i+1]<<8)+(e[i+2]<<16)+(e[i+3]<<24),l=(l&$n[d])+1,i+=d}if(i+l>r)throw new Error("snappy error literal exceeds input length");kt(e,i,t,o,l),i+=l,o+=l}else{let l=0;switch(f&3){case 1:s=(f>>>2&7)+4,l=e[i]+(f>>>5<<8),i++;break;case 2:if(r<=i+1)throw new Error("snappy error end of input");s=(f>>>2)+1,l=e[i]+(e[i+1]<<8),i+=2;break;case 3:if(r<=i+3)throw new Error("snappy error end of input");s=(f>>>2)+1,l=e[i]+(e[i+1]<<8)+(e[i+2]<<16)+(e[i+3]<<24),i+=4;break;default:break}if(l===0||isNaN(l))throw new Error(`invalid offset ${l} pos ${i} inputLength ${r}`);if(l>o)throw new Error("cannot copy from before start of buffer");kt(t,o-l,t,o,s),o+=s}}if(o!==n)throw new Error("premature end of input")}function Gt(e,t,{type:r,element:n,schemaPath:i}){let o=new DataView(e.buffer,e.byteOffset,e.byteLength),f={view:o,offset:0},s,l=Fn(f,t,i),{definitionLevels:d,numNulls:c}=qn(f,t,i),a=t.num_values-c;if(t.encoding==="PLAIN")s=se(f,r,a,n.type_length);else if(t.encoding==="PLAIN_DICTIONARY"||t.encoding==="RLE_DICTIONARY"||t.encoding==="RLE"){let u=r==="BOOLEAN"?1:o.getUint8(f.offset++);u?(s=new Array(a),r==="BOOLEAN"?(C(f,u,s),s=s.map((m)=>!!m)):C(f,u,s,o.byteLength-f.offset)):s=new Uint8Array(a)}else if(t.encoding==="BYTE_STREAM_SPLIT")s=Ze(f,a,r,n.type_length);else if(t.encoding==="DELTA_BINARY_PACKED")s=r==="INT32"?new Int32Array(a):new BigInt64Array(a),ee(f,a,s);else if(t.encoding==="DELTA_LENGTH_BYTE_ARRAY")s=new Array(a),Ke(f,a,s);else throw new Error(`parquet unsupported encoding: ${t.encoding}`);return{definitionLevels:d,repetitionLevels:l,dataPage:s}}function Fn(e,t,r){if(r.length>1){let n=De(r);if(n){let i=new Array(t.num_values);return C(e,Te(n),i),i}}return[]}function qn(e,t,r){let n=ne(r);if(!n)return{definitionLevels:[],numNulls:0};let i=new Array(t.num_values);C(e,Te(n),i);let o=t.num_values;for(let f of i)f===n&&o--;return o===0&&(i.length=0),{definitionLevels:i,numNulls:o}}function ve(e,t,r,n){let i,o=n?.[r];if(r==="UNCOMPRESSED")i=e;else if(o)i=o(e,t);else if(r==="SNAPPY")i=new Uint8Array(t),Yt(e,i);else throw new Error(`parquet unsupported compression codec: ${r}`);if(i?.length!==t)throw new Error(`parquet decompressed page length ${i?.length} does not match header ${t}`);return i}function jt(e,t,r){let i={view:new DataView(e.buffer,e.byteOffset,e.byteLength),offset:0},{type:o,element:f,schemaPath:s,codec:l,compressors:d}=r,c=t.data_page_header_v2;if(!c)throw new Error("parquet data page header v2 is undefined");let a=kn(i,c,s);i.offset=c.repetition_levels_byte_length;let u=Yn(i,c,s),m=t.uncompressed_page_size-c.definition_levels_byte_length-c.repetition_levels_byte_length,p=e.subarray(i.offset);c.is_compressed!==!1&&(p=ve(p,m,l,d));let g=new DataView(p.buffer,p.byteOffset,p.byteLength),y={view:g,offset:0},h,_=c.num_values-c.num_nulls;if(c.encoding==="PLAIN")h=se(y,o,_,f.type_length);else if(c.encoding==="RLE")h=new Array(_),C(y,1,h),h=h.map((w)=>!!w);else if(c.encoding==="PLAIN_DICTIONARY"||c.encoding==="RLE_DICTIONARY"){let w=g.getUint8(y.offset++);h=new Array(_),C(y,w,h,m-1)}else if(c.encoding==="DELTA_BINARY_PACKED")h=o==="INT32"?new Int32Array(_):new BigInt64Array(_),ee(y,_,h);else if(c.encoding==="DELTA_LENGTH_BYTE_ARRAY")h=new Array(_),Ke(y,_,h);else if(c.encoding==="DELTA_BYTE_ARRAY")h=new Array(_),qt(y,_,h);else if(c.encoding==="BYTE_STREAM_SPLIT")h=Ze(y,_,o,f.type_length);else throw new Error(`parquet unsupported encoding: ${c.encoding}`);return{definitionLevels:u,repetitionLevels:a,dataPage:h}}function kn(e,t,r){let n=De(r);if(!n)return[];let i=new Array(t.num_values);return C(e,Te(n),i,t.repetition_levels_byte_length),i}function Yn(e,t,r){let n=ne(r);if(n){let i=new Array(t.num_values);return C(e,Te(n),i,t.definition_levels_byte_length),i}}function Te(e){return 32-Math.clz32(e)}function Je(e,{groupStart:t,selectStart:r,selectEnd:n},i,o){let{pathInSchema:f,schemaPath:s}=i,l=Ce(s),d=[],c,a,u=0,m=0,p=o&&(()=>{a&&o({pathInSchema:f,columnData:a,rowStart:t+u-a.length,rowEnd:t+u})});for(;(l?u<n:e.offset<e.view.byteLength-1)&&!(e.offset>=e.view.byteLength-1);){let g=Gn(e);if(g.type==="DICTIONARY_PAGE"){let{data:y}=Vt(e,g,i,c,void 0,0);y&&(c=Oe(y,i))}else{let y=a?.length||0,h=Vt(e,g,i,c,a,r-u);h.skipped?(d.length||(m+=h.skipped),u+=h.skipped):h.data&&a===h.data?u+=h.data.length-y:h.data&&h.data.length&&(p?.(),d.push(h.data),u+=h.data.length,a=h.data)}}return p?.(),{data:d,skipped:m}}function Vt(e,t,r,n,i,o){let{type:f,element:s,schemaPath:l,codec:d,compressors:c}=r,a=new Uint8Array(e.view.buffer,e.view.byteOffset+e.offset,t.compressed_page_size);if(e.offset+=t.compressed_page_size,t.type==="DATA_PAGE"){let u=t.data_page_header;if(!u)throw new Error("parquet data page header is undefined");if(o>u.num_values&&Ce(l))return{skipped:u.num_values};let m=ve(a,Number(t.uncompressed_page_size),d,c),{definitionLevels:p,repetitionLevels:g,dataPage:y}=Gt(m,u,r),h=Pe(y,n,u.encoding,r),_=Array.isArray(i)?i:[];return{skipped:0,data:He(_,p,g,h,l)}}else if(t.type==="DATA_PAGE_V2"){let u=t.data_page_header_v2;if(!u)throw new Error("parquet data page header v2 is undefined");if(o>u.num_rows)return{skipped:u.num_values};let{definitionLevels:m,repetitionLevels:p,dataPage:g}=jt(a,t,r),y=Pe(g,n,u.encoding,r),h=Array.isArray(i)?i:[];return{skipped:0,data:He(h,m,p,y,l)}}else if(t.type==="DICTIONARY_PAGE"){let u=t.dictionary_page_header;if(!u)throw new Error("parquet dictionary page header is undefined");let m=ve(a,Number(t.uncompressed_page_size),d,c),p={view:new DataView(m.buffer,m.byteOffset,m.byteLength),offset:0};return{skipped:0,data:se(p,f,u.num_values,s.type_length)}}else throw new Error(`parquet unsupported page type: ${t.type}`)}function Gn(e){let t=N(e),r=de[t.field_1],n=t.field_2,i=t.field_3,o=t.field_4,f=t.field_5&&{num_values:t.field_5.field_1,encoding:O[t.field_5.field_2],definition_level_encoding:O[t.field_5.field_3],repetition_level_encoding:O[t.field_5.field_4],statistics:t.field_5.field_5&&{max:t.field_5.field_5.field_1,min:t.field_5.field_5.field_2,null_count:t.field_5.field_5.field_3,distinct_count:t.field_5.field_5.field_4,max_value:t.field_5.field_5.field_5,min_value:t.field_5.field_5.field_6}},s=t.field_6,l=t.field_7&&{num_values:t.field_7.field_1,encoding:O[t.field_7.field_2],is_sorted:t.field_7.field_3},d=t.field_8&&{num_values:t.field_8.field_1,num_nulls:t.field_8.field_2,num_rows:t.field_8.field_3,encoding:O[t.field_8.field_4],definition_levels_byte_length:t.field_8.field_5,repetition_levels_byte_length:t.field_8.field_6,is_compressed:t.field_8.field_7===void 0?!0:t.field_8.field_7,statistics:t.field_8.field_8};return{type:r,uncompressed_page_size:n,compressed_page_size:i,crc:o,data_page_header:f,index_page_header:s,dictionary_page_header:l,data_page_header_v2:d}}function Wt(e,{metadata:t},r){let n=[];for(let i of r.chunks){let{path_in_schema:o}=i.columnMetadata,f=_e(t.schema,o),s={pathInSchema:o,element:f[f.length-1].element,schemaPath:f,...e,...i.columnMetadata,parsers:{...M,...e.parsers}},{startByte:l,endByte:d}=i.range;"pageLocations"in i?n.push({pathInSchema:o,data:zt(e,r,i,i.pageLocations,s)}):"offsetIndex"in i?n.push({pathInSchema:o,data:Promise.resolve(e.file.slice(i.offsetIndex.startByte,i.offsetIndex.endByte)).then((c)=>{let a=ie({view:new DataView(c),offset:0}).page_locations;return zt(e,r,i,a,s)})}):n.push({pathInSchema:o,data:Promise.resolve(e.file.slice(l,d)).then((c)=>{let a={view:new DataView(c),offset:0};return Je(a,r,s,e.onPage)})})}return{groupStart:r.groupStart,groupRows:r.groupRows,selectStart:r.selectStart,selectEnd:r.selectEnd,asyncColumns:n}}async function zt(e,t,r,n,i){let{data_page_offset:o,dictionary_page_offset:f}=r.columnMetadata,{selectStart:s,selectEnd:l}=t,{startByte:d,endByte:c}=r.range,a=-1,u=f||o<n[0].offset;for(let _=0;_<n.length;_++){let w=n[_],A=Number(w.first_row_index),I=_+1<n.length?Number(n[_+1].first_row_index):t.groupRows;a<0&&I>s&&(d=Number(w.offset),a=A),A<l&&(c=Number(w.offset)+w.compressed_page_size)}a<0&&(a=0);let m;if(u&&a){let _=Number(n[0].offset)-r.range.startByte,[w,A]=await Promise.all([e.file.slice(r.range.startByte,Number(n[0].offset)),e.file.slice(d,c)]),I=new Uint8Array(_+A.byteLength);I.set(new Uint8Array(w,0,_)),I.set(new Uint8Array(A),_),m=new DataView(I.buffer)}else u?m=new DataView(await e.file.slice(r.range.startByte,c)):m=new DataView(await e.file.slice(d,c));let p={view:m,offset:0},g=a?{...t,groupStart:t.groupStart+a,selectStart:t.selectStart-a,selectEnd:t.selectEnd-a}:t,{data:y,skipped:h}=Je(p,g,i,e.onPage);return{data:y,skipped:a+h}}async function Qe({asyncColumns:e},t,r,n,i){let o=await Promise.all(e.map((a)=>a.data.then(({skipped:u,data:m})=>({skipped:u,data:Ge(m)})))),f=r-t;if(i==="object"){let a=Array(f);for(let u=0;u<f;u++){let m={};for(let p=0;p<e.length;p++){let{data:g,skipped:y}=o[p];m[e[p].pathInSchema[0]]=g[t+u-y]}a[u]=m}return a}let s=e.map((a)=>a.pathInSchema[0]).filter((a)=>!n||n.includes(a)),l=n??s,d=l.map((a)=>e.findIndex((u)=>u.pathInSchema[0]===a)),c=Array(f);for(let a=0;a<f;a++){let u=Array(e.length);for(let m=0;m<l.length;m++){let p=d[m];if(p<0)throw new Error(`parquet column not found: ${l[m]}`);let{data:g,skipped:y}=o[p];u[m]=g[t+a-y]}c[a]=u}return c}function Xe(e,t,r){let{asyncColumns:n}=e,i={...M,...r},o=[];for(let f of t.children)if(f.children.length){let s=n.filter((l)=>l.pathInSchema[0]===f.element.name);if(!s.length)continue;o.push({pathInSchema:f.path,data:(async()=>{let l=await Promise.all(s.map((p)=>p.data)),d=new Map,c=l.map(({data:p})=>Ge(p)),a=Math.max(e.selectStart??0,...l.map((p)=>p.skipped)),u=Math.min(e.selectEnd??1/0,...l.map((p,g)=>p.skipped+c[g].length));for(let p=0;p<s.length;p++){let g=a-l[p].skipped,y=Math.max(0,u-a);d.set(s[p].pathInSchema.join("."),c[p].slice(g,g+y))}X(d,f,i);let m=d.get(f.element.name);if(!m)throw new Error("parquet column data not assembled");return{data:[m],skipped:a}})()})}else{let s=n.find((l)=>l.pathInSchema[0]===f.element.name);s&&o.push(s)}return{...e,asyncColumns:o}}async function Ht(e){let t=await jn(e);return{options:t,plan:St(t)}}async function jn(e){let t=e.metadata??await G(e.file,e),r=R(t).children.map((f)=>f.element.name),i=Ae(e.filter).filter((f)=>!r.includes(f));if(i.length)throw new Error(`parquet filter columns not found: ${i.join(", ")}`);if(e.columns){let f=e.columns.filter((s)=>!r.includes(s));if(f.length)throw new Error(`parquet column not found: ${f[0]}`)}let o={...e,metadata:t};return o=await Vn(o),o=await zn(o),o}function Kt(e,t){let r={...e,file:je(e.file,t)};return t.groups.map((n)=>Wt(r,t,n))}async function Vn(e){if(!e.useBloomFilters||!e.filter||!e.metadata)return e;let t=R(e.metadata),r={};for(let i of t.children)r[i.element.name]=i.element;let n=await Ot({file:e.file,metadata:e.metadata,filter:e.filter,filterStrict:e.filterStrict});return{...e,bloomFiltersByGroup:n,schemaElements:r}}async function zn(e){if(!e.usePageIndex||!e.filter||!e.metadata)return e;let{pageRangesByGroup:t,pageLocationsByGroup:r}=await Mt({file:e.file,metadata:e.metadata,filter:e.filter,filterStrict:e.filterStrict,rowStart:e.rowStart,rowEnd:e.rowEnd,columns:e.columns,bloomFiltersByGroup:e.bloomFiltersByGroup,schemaElements:e.schemaElements,parsers:e.parsers});return{...e,pageRangesByGroup:t,pageLocationsByGroup:r}}var Zt=Symbol("rowIndex");async function Re(e){e.metadata??(e.metadata=await G(e.file,e));let{rowStart:t=0,rowEnd:r,columns:n,onChunk:i,onComplete:o,rowFormat:f,filter:s,filterStrict:l=!0}=e;if(s&&f!=="object")throw new Error('parquet filter requires rowFormat: "object"');if(e.includeRowIndex&&f!=="object")throw new Error('parquet includeRowIndex requires rowFormat: "object"');let d=Ae(s),c=n;if(n&&d.length){let _=new Set(n),w=d.filter((A)=>!_.has(A));w.length&&(c=[...n,...w])}let a=c===n?e:{...e,columns:c},u=await Ht(a),m=u.options,p=c!==n,g=Kt(m,u.plan);if(!o&&!i){await et(g);return}if(!m.metadata)throw new Error("parquet requires metadata");let y=R(m.metadata),h=g.map((_)=>Xe(_,y,e.parsers));if(i)for(let _ of h)for(let w of _.asyncColumns)w.data.then(({data:A,skipped:I})=>{let x=_.groupStart+I;for(let E of A)i({columnName:w.pathInSchema[0],columnData:E,rowStart:x,rowEnd:x+E.length}),x+=E.length},()=>{});if(o){await et(h);let _=[];for(let w of h){let A=w.selectStart??Math.max(t-w.groupStart,0),I=w.selectEnd??Math.min((r??1/0)-w.groupStart,w.groupRows),x=f==="object"?await Qe(w,A,I,c,"object"):await Qe(w,A,I,n,"array");if(e.includeRowIndex)for(let E=0;E<x.length;E++)Object.defineProperty(x[E],Zt,{value:w.groupStart+A+E});if(s){for(let E of x)if(F(E,s,l)){if(p&&n)for(let L of d)n.includes(L)||delete E[L];_.push(E)}}else Ye(_,x)}o(_)}else await et(h)}async function et(e){let t=e.flatMap((i)=>i.asyncColumns.map((o)=>o.data)),n=(await Promise.allSettled(t)).find((i)=>i.status==="rejected");if(n)throw n.reason}function tt(e){return new Promise((t,r)=>{Re({...e,rowFormat:"object",onComplete:t}).catch(r)})}return fn(Wn);})();
return hyparquet;
}

/* ------------------- Constants ------------------- */

const DEFAULT_DATA_DIR = "assets/data/demo/ed.ac.uk/";
const DEMO_FILES = ["summary.parquet", "captures.parquet"];
const REPLAY_FALLBACK = {
  noToolbar: ["noToolbar", "rewritten", "raw"],
  rewritten: ["rewritten", "noToolbar", "raw"],
  raw: ["raw", "noToolbar", "rewritten"],
};

const DAY_MS = 86400000;
const MONTH_MS = 30.44 * DAY_MS;
const YEAR_MS = 365.25 * DAY_MS;
const INTRO_DURATION_MS = 3200;

const SPACE = [0, 4, 8, 12, 16, 24, 32];
const LINE = 1;
const CHAPTER_H = SPACE[5];
const OVERVIEW_H = CHAPTER_H + SPACE[6];
const AXIS_H = 43;
const CAP_H = 8.5;
const centreText = height => Math.round((height + CAP_H) / 2);
const AXIS_TEXT_Y = centreText(AXIS_H - LINE);
document.documentElement.style.setProperty("--overview-h", `${OVERVIEW_H}px`);
document.documentElement.style.setProperty("--axis-h", `${AXIS_H}px`);
const MINI_BOTTOM = OVERVIEW_H - LINE;
const MINI_HEIGHT = MINI_BOTTOM - CHAPTER_H - SPACE[2];
const CHROME_H = AXIS_H + OVERVIEW_H;
const BAND_H = 30;
const PLOT_EDGE_PAD = 5;

const ZOOM_MIN_PX_YEAR = 2;
const ZOOM_MAX_PX_YEAR = 50000;
const ROW_MIN_H = .0001;
const ROW_MAX_H = 32;
const DENSE_ROW_H = 1;
const DENSE_MAX_STACK = 16;
const LABEL_MIN_ROW_H = 11;
const TICK_SPACING_PX = 90;

const PLOT_MAX_H = 15000000;
const CANVAS_MAX_SIDE = 16000;
const DRAW_MARGIN = 100;

const CAPTURE_SIZE = 4;
const CAPTURE_HIT_RADIUS = 20;
const CAPTURE_MIN_GAP = 8;
const CAPTURE_MIN_ROW_H = 14;
const CAPTURE_ZOOM_MIN_PX_YEAR = 120;

const ERAS = [
  {
    start: "1991-01-01",
    end: "1995-12-31",
    label: "Early Web",
    zoom: 0,
    lane: 0,
  },
  { start: "1993-04-30", end: "1995-12-31", label: "Mosaic", zoom: 1, lane: 1 },
  {
    start: "1994-10-01",
    end: "1999-12-31",
    label: "GeoCities",
    zoom: 2,
    lane: 2,
  },
  {
    start: "1995-01-01",
    end: "2001-03-31",
    label: "Browser Wars",
    zoom: 0,
    lane: 0,
  },
  {
    start: "1995-08-09",
    end: "2001-12-31",
    label: "Dot-com Boom",
    zoom: 1,
    lane: 1,
  },
  {
    start: "1996-01-01",
    end: "2003-12-31",
    label: "Animated GIFs",
    zoom: 2,
    lane: 2,
  },
  { start: "1997-01-01", end: "2004-12-31", label: "Flash", zoom: 1, lane: 3 },
  {
    start: "1998-09-04",
    end: "2010-12-31",
    label: "Google Search",
    zoom: 1,
    lane: 0,
  },
  {
    start: "1999-01-01",
    end: "2008-12-31",
    label: "Portal Era",
    zoom: 2,
    lane: 1,
  },
  {
    start: "2003-01-01",
    end: "2008-12-31",
    label: "Blogs & RSS",
    zoom: 1,
    lane: 2,
  },
  {
    start: "2004-01-01",
    end: "2013-12-31",
    label: "Web 2.0",
    zoom: 0,
    lane: 0,
  },
  {
    start: "2004-02-01",
    end: "2016-12-31",
    label: "Social Networks",
    zoom: 1,
    lane: 1,
  },
  {
    start: "2005-02-14",
    end: "2020-12-31",
    label: "YouTube Era",
    zoom: 2,
    lane: 2,
  },
  { start: "2005-01-01", end: "2012-12-31", label: "AJAX", zoom: 2, lane: 3 },
  {
    start: "2007-06-29",
    end: "2016-12-31",
    label: "Touch Web",
    zoom: 0,
    lane: 0,
  },
  {
    start: "2008-07-10",
    end: "2020-12-31",
    label: "App Economy",
    zoom: 1,
    lane: 1,
  },
  { start: "2008-09-02", end: "2018-12-31", label: "Chrome", zoom: 2, lane: 2 },
  {
    start: "2010-01-01",
    end: "2017-12-31",
    label: "Responsive Design",
    zoom: 1,
    lane: 3,
  },
  {
    start: "2013-01-01",
    end: "2020-12-31",
    label: "Mobile-first Web",
    zoom: 0,
    lane: 0,
  },
  {
    start: "2013-01-01",
    end: "2021-12-31",
    label: "Infinite Scroll",
    zoom: 2,
    lane: 1,
  },
  {
    start: "2014-01-01",
    end: "2021-12-31",
    label: "HTTPS Everywhere",
    zoom: 1,
    lane: 2,
  },
  {
    start: "2015-01-01",
    end: "2022-12-31",
    label: "Single-page Apps",
    zoom: 2,
    lane: 3,
  },
  {
    start: "2016-01-01",
    end: "2022-12-31",
    label: "Progressive Web Apps",
    zoom: 2,
    lane: 4,
  },
  {
    start: "2016-01-01",
    end: "2024-12-31",
    label: "Creator Economy",
    zoom: 1,
    lane: 5,
  },
  {
    start: "2020-01-01",
    end: "2023-12-31",
    label: "Remote-first Internet",
    zoom: 1,
    lane: 1,
  },
  {
    start: "2020-01-01",
    end: "2023-12-31",
    label: "NFT Boom",
    zoom: 2,
    lane: 2,
  },
  { start: "2021-01-01", end: "2024-12-31", label: "Web3", zoom: 1, lane: 3 },
  {
    start: "2021-01-01",
    end: "2024-12-31",
    label: "Crypto Mainstream",
    zoom: 2,
    lane: 4,
  },
  { start: "2021-01-01", end: "2026-12-31", label: "AI Web", zoom: 0, lane: 0 },
  {
    start: "2022-11-30",
    end: "2026-12-31",
    label: "Generative AI",
    zoom: 1,
    lane: 1,
  },
  {
    start: "2023-01-01",
    end: "2026-12-31",
    label: "LLM Search",
    zoom: 2,
    lane: 2,
  },
  {
    start: "2024-01-01",
    end: "2026-12-31",
    label: "AI Agents",
    zoom: 2,
    lane: 3,
  },
].map(era => ({
  ...era,
  startMs: Date.parse(era.start),
  endMs: Date.parse(era.end),
}));

const TOP_ERAS = ERAS.filter(era => era.zoom === 0)
  .sort((a, b) => a.startMs - b.startMs)
  .map((era, i, sorted) => ({
    label: era.label,
    startMs: era.startMs,
    endMs: i + 1 < sorted.length ? sorted[i + 1].startMs : Infinity,
  }));

const SCOPES = [
  { id: "root", label: "Main site", hint: "The site itself, like example.com" },
  { id: "hosts", label: "Subdomains", hint: "Sections of a site, like blog.example.com" },
  { id: "deep", label: "Pages", hint: "Single pages, like example.com/about" },
];

const EMPTY_MESSAGE =
  "No hosts match the current filters — clear a filter or search to see this view.";

/* ------------------- Elements ------------------- */

const $ = id => document.getElementById(id);

const viewport = $("timeline-viewport");
const surface = $("timeline-surface");
const plotWrap = $("timeline-plot");
const plotCanvas = $("timeline-plot-canvas");
const axisCanvas = $("timeline-axis-canvas");
const overviewCanvas = $("timeline-overview-canvas");
const plotCtx = plotCanvas.getContext("2d");
const axisCtx = axisCanvas.getContext("2d");
const overviewCtx = overviewCanvas.getContext("2d");
const bands = $("timeline-bands");
const captureHighlight = $("capture-highlight");
const popover = $("timeline-popover");

const searchInput = $("url-search");
const sortSelect = $("sort-select");
const viewPicker = $("view-picker");
const viewButton = $("view-button");
const viewMenu = $("view-menu");
const sortPicker = $("sort-picker");
const sortButton = $("sort-button");
const sortMenu = $("sort-menu");

const growthView = $("growth-view");
const growthCanvas = $("growth-canvas");
const survivalView = $("survival-view");
const survivalCanvas = $("survival-canvas");
const spiralCanvas = $("spiral-canvas");
const archiveHeatCanvas = $("archive-heat-canvas");
const archiveHeatView = $("archive-heat-view");
const spiralView = $("spiral-view");
const coreCanvas = $("core-canvas");
const coreView = $("core-view");
const skyCanvas = $("sky-canvas");
const skyView = $("sky-view");
const orbitCanvas = $("orbit-canvas");
const orbitView = $("orbit-view");
const arcsCanvas = $("arcs-canvas");
const arcsView = $("arcs-view");
const riverCanvas = $("river-canvas");
const riverView = $("river-view");
const dialCanvas = $("dial-canvas");
const dialView = $("dial-view");
const quiltCanvas = $("quilt-canvas");
const quiltView = $("quilt-view");
const cadenceCanvas = $("cadence-canvas");
const cadenceView = $("cadence-view");
const relayCanvas = $("relay-canvas");
const relayView = $("relay-view");
const loomCanvas = $("loom-canvas");
const loomView = $("loom-view");
const familyCanvas = $("family-canvas");
const familyView = $("family-view");
const archivesPicker = $("archives-picker");
const archivesButton = $("archives-button");
const archivesMenu = $("archives-menu");
const archivesList = $("archives-list");
const archivesAllButton = $("archives-all-button");
const archivesNoneButton = $("archives-none-button");
const archivesMergedButton = $("archives-merged-button");
const archivesSeparateButton = $("archives-separate-button");

const scopesPicker = $("scopes-picker");
const scopesButton = $("scopes-button");
const scopesMenu = $("scopes-menu");
const scopesList = $("scopes-list");

const uploadButton = $("upload-button");
const folderInput = $("folder-input");
const dropHint = $("drop-hint");

const viewerDialog = $("viewer-dialog");
const viewerFrame = $("viewer-frame");
const viewerHostEl = $("viewer-host");
const viewerArchiveEl = $("viewer-archive");
const viewerDateEl = $("viewer-date");
const viewerCountEl = $("viewer-count");
const viewerExternalLink = $("viewer-external-link");
const viewerMeasureLink = $("viewer-measure-link");
const viewerMessage = $("viewer-message");
const viewerAddress = viewerHostEl.parentElement;
const centreAddress = () => {
  const r = viewerAddress.getBoundingClientRect(), d = viewerAddress.closest(".dialog").getBoundingClientRect();
  viewerAddress.style.setProperty("--centre", Math.round(d.left + d.width / 2 - (r.left + r.width / 2)) + "px");
};
new ResizeObserver(centreAddress).observe(viewerAddress);
const viewerPrevButton = $("viewer-prev-button");
const viewerNextButton = $("viewer-next-button");
const viewerCloseButton = $("viewer-close-button");

const dpr = window.devicePixelRatio || 1;
const cssToken = name =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const hexToRgb = hex => {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.replace(/./g, "$&$&") : h;
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
};
const SANS = getComputedStyle(document.body).fontFamily;
const FONT_SM = `${getComputedStyle(document.documentElement).getPropertyValue("--size-small").trim() || "13.5px"} ${SANS}`;
let FG = "";
let BG = "";
let GREEN = "";
let FG_RGB = [0, 0, 0];
let LIVE_RGB = [0, 0, 0];
let zoomT = 0;
let GREY_RGB = [0, 0, 0];
let SHADE_RGB = [];
let GREEN_RGB = [0, 0, 0];

const readTheme = () => {
  FG_RGB = hexToRgb(cssToken("--fg"));
  GREEN_RGB = hexToRgb(cssToken("--green"));
  FG = FG_RGB.join(",");
  SHADE_RGB = [0, 1, 2, 3, 4].map(n => hexToRgb(cssToken(`--shade-${n}`)));
  GREY_RGB = hexToRgb(cssToken("--shade-2"));
  BG = hexToRgb(cssToken("--bg")).join(",");
  GREEN = GREEN_RGB.join(",");
};

/* ------------------- Appearance ------------------- */

const applyTheme = () => {
  document.documentElement.dataset.theme = "light";
  readTheme();
};

applyTheme();

/* ------------------- Icons ------------------- */

const ICON_PATHS = {
  close: '<path d="m12 4-8 8m0-8 8 8"/>',
  arrow: '<path d="M5.5 4.5h6v6m-7 1 7-7"/>',
  back: '<path d="M10 3.5 5.5 8l4.5 4.5"/>',
  forward: '<path d="M6 3.5 10.5 8 6 12.5"/>',
  reload: '<path d="M13.78 2.23v3.15h-3.15m3.15 2.62A5.78 5.78 0 1 1 8 2.23c1.62 0 3.45.29 5.78 3.15"/>',
  measure: '<path d="M2.5 11.5a5.5 5.5 0 1 1 11 0M8 11.5l2.5-4"/>',
  popout: '<path d="M13 3 8 8m2-5h3v3M7.5 3H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8.5"/>',
  inspect: '<path d="m10.25 10.25 3.25 3.25M2.5 7a4.5 4.5 0 1 0 8.99.01A4.5 4.5 0 0 0 2.5 7"/>',
  filter: '<path d="M2.5 3.5h11l-4.25 5v5h-2.5v-5l-4.25-5"/>',
  sort: '<path d="m9.12 10.25 2.26 2.25 2.24-2.25M11.38 3.5v9m-9-6.75L4.62 3.5l2.26 2.25M4.62 12.5v-9"/>',
  archive: '<path d="M2.5 4.5h11M3.5 4.5v7.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V4.5M5 2.5h6M6.75 7.5h2.5"/>',
  scale: '<path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/>',
  fit: '<path d="M2.5 6V2.5H6m4 0h3.5V6m0 4v3.5H10m-4 0H2.5V10"/>',
  folder: '<path d="M2.5 4.5a1 1 0 0 1 1-1h3l1.5 1.5h4.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z"/>',
  file: '<path d="M4 2.5h5l3 3v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1M9 2.5v3h3"/>',
  link: '<path d="M9 7a2.5 2.5 0 0 0-3.54 0l-2 2A2.5 2.5 0 0 0 7 12.54l.5-.5M7 9a2.5 2.5 0 0 0 3.54 0l2-2A2.5 2.5 0 0 0 9 3.46l-.5.5"/>',
  view: '<path d="M3.5 13.5V8m4.5 5.5v-11m4.5 11V5.5"/>',
  upload: '<path d="M3 9.5V12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9.5m-8-4 3-3 3 3M8 10V2.5"/>',
};
const icon = (name, cls = "", size = 16) => `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${+(1.25 * 16 / size).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;
for (const el of document.querySelectorAll("svg[data-icon]")) el.outerHTML = icon(el.dataset.icon, el.getAttribute("class") || "", +(el.dataset.size || 16));

/* ------------------- State ------------------- */

let hosts = [];
let mergedHosts = [];
let visible = [];
let currentRows = [];
let allArchives = [];
let selectedArchives = new Set();
let selectedScopes = new Set(SCOPES.map(s => s.id));
let scopeCounts = new Map();
let populationCurve = [];
let maxPopulation = 1;
let collectedMs = 0;
let archivesSeparate = false;
let liveExtended = true;

let viewMode = "timeline-date";
let fullStart = 0;
let fullEnd = 0;
let pxPerYear = 40;
let rowHeight = 6;
let rowsTotal = 1;
let plotFullHeight = 0;
let labelReserve = 60;

let playingIntro = false;
let introClipX = null;
let introId = 0;
let introRedraw = null;
let pendingIntro = null;

let scrollFrame = null;
let dropDepth = 0;
let dragging = false;
let dragMoved = false;
let dragX = 0;
let dragY = 0;

let viewerHost = null;
let viewerMementos = [];
let viewerIndex = -1;
let viewerRequestId = 0;

/* ------------------- Helpers ------------------- */

const squarePath = (ctx, x, y, r) => ctx.rect(x - r, y - r, r * 2, r * 2);

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => HTML_ESCAPES[c]);
const INK_LINE = .17;
const INK_MUTED = .6;
const INK_RAISED = .06;
const ink = alpha => `rgba(${FG},${alpha})`;
const solidCache = new Map();
const solid = alpha => {
  const key = Math.round(alpha * 100);
  if (!solidCache.has(key)) {
    const fg = FG.split(",");
    const bg = BG.split(",");
    solidCache.set(key, `rgb(${fg.map((v, i) => Math.round(bg[i] * (1 - key / 100) + v * (key / 100))).join(",")})`);
  }
  return solidCache.get(key);
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const pad2 = n => String(n).padStart(2, "0");
const bump = (map, key) => map.set(key, (map.get(key) || 0) + 1);
const maxOf = (values, initial = -Infinity) => {
  let max = initial;
  for (const value of values) if (value > max) max = value;
  return max;
};
const lowerBound = (sorted, value) => {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
};

const toStamp = date => date.toISOString().replace(/\D/g, "").slice(0, 14);
function fromStamp(stamp) {
  const m = /^(\d{4})(\d\d)?(\d\d)?(\d\d)?(\d\d)?(\d\d)?/.exec(stamp);
  if (!m) return null;
  const [year, month, day, hour, minute, second] = m.slice(1).map(Number);
  return new Date(Date.UTC(year, (month || 1) - 1, day || 1, hour || 0, minute || 0, second || 0));
}

const toWayback = ms => toStamp(new Date(ms));

const prettyDate = ms => {
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const prettyDateTime = ms => {
  return new Date(ms).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatSpan = ms => {
  const days = Math.max(1, Math.floor(ms / DAY_MS));
  const years = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30);
  const plural = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  if (years || months)
    return [years && plural(years, "year"), months && plural(months, "month")]
      .filter(Boolean)
      .join(" ");
  return plural(days % 30, "day");
};

const sizeCanvas = (canvas, width, height) => {
  const largest = Math.max(width, height) * dpr;
  const scale =
    largest > CANVAS_MAX_SIDE ? dpr * (CANVAS_MAX_SIDE / largest) : dpr;
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  return ctx;
};

/* ------------------- Addresses ------------------- */

function address(url) {
  try {
    const { host, pathname, search } = new URL(url);
    return `http://${host.replace(/^www\d*\./, "")}${pathname.replace(/(.)\/$/, "$1")}${search}`;
  } catch {
    return String(url);
  }
}

const fill = (template, values) =>
  template.replace(/(=?)\{(\w+)\}/g, (whole, eq, key) => {
    const value = values[key];
    if (value == null) return whole;
    return eq ? `=${encodeURIComponent(value)}` : String(value);
  });

const toLink = ({ archive, from, to, url }) =>
  `#${[archive, [from, to].filter(Boolean).join("-"), url].filter(Boolean).join("/")}`;

const fromLink = link => /^#(?:(?<archive>[\w,-]+)\/)?(?<from>\d{4,14})(?:-(?<to>\d{4,14}))?\/(?<url>.+)$/.exec(link)?.groups ?? {};

/* ------------------- TOML ------------------- */

const TOML_SPACE = /[ \t]*/y;
const TOML_GAP = /(?:[ \t\r\n]+|#[^\n]*)*/y;
const TOML_COMMENT = /#[^\n]*/y;
const TOML_KEY = /[A-Za-z0-9_-]+/y;
const TOML_VALUE = /[^\s,\]}#]+/y;
const TOML_ESCAPES = { n: "\n", t: "\t", r: "\r", b: "\b", f: "\f" };

function parseTOML(src) {
  const root = {}, comments = {};
  let i = 0, path = [], table = root;

  const fail = what => {
    throw new SyntaxError(`TOML: expected ${what} on line ${src.slice(0, i).split("\n").length}`);
  };
  const eat = pattern => {
    pattern.lastIndex = i;
    const m = pattern.exec(src);
    if (m) i = pattern.lastIndex;
    return m?.[0];
  };
  const take = text => src.startsWith(text, i) && !!(i += text.length);
  const need = text => take(text) || fail(`"${text}"`);
  const quoted = () => src[i] === '"' || src[i] === "'";

  function string() {
    const quote = src[i], triple = quote.repeat(3), long = src.startsWith(triple, i), end = long ? triple : quote;
    let out = "";

    for (i += end.length; i < src.length; i++) {
      if (take(end)) return out;
      const c = src[i];
      if (c === "\n" && !long) break;
      if (c !== "\\" || quote === "'") {
        out += c;
        continue;
      }
      const code = src[++i], size = { u: 4, U: 8 }[code];
      if (size) {
        out += String.fromCodePoint(parseInt(src.slice(i + 1, i + 1 + size), 16));
        i += size;
      } else out += TOML_ESCAPES[code] ?? code;
    }

    return fail("a closing quote");
  }

  function keys() {
    const out = [];
    do {
      eat(TOML_SPACE);
      out.push(quoted() ? string() : eat(TOML_KEY) ?? fail("a key"));
      eat(TOML_SPACE);
    } while (take("."));
    return out;
  }

  function list(close, item) {
    for (eat(TOML_GAP); !take(close); eat(TOML_GAP)) {
      item();
      eat(TOML_GAP);
      if (!take(",") && src[i] !== close) fail(`"," or "${close}"`);
    }
  }

  function value() {
    eat(TOML_SPACE);
    if (quoted()) return string();
    if (take("[")) {
      const out = [];
      list("]", () => out.push(value()));
      return out;
    }
    if (take("{")) {
      const out = {};
      list("}", () => pair(out));
      return out;
    }

    const word = eat(TOML_VALUE) ?? fail("a value");
    if (word === "true" || word === "false") return word === "true";
    const number = Number(word.replace(/_/g, ""));
    return isNaN(number) ? word : number;
  }

  function pair(target) {
    const at = keys();
    need("=");
    for (const key of at.slice(0, -1)) target = target[key] ??= {};
    target[at.at(-1)] = value();
    return at;
  }

  function open(at, many) {
    let node = root;
    for (const [n, key] of at.entries()) {
      node[key] ??= many && n === at.length - 1 ? [] : {};
      node = node[key];
      if (!Array.isArray(node)) continue;
      if (many && n === at.length - 1) node.push({});
      node = node.at(-1);
    }
    return node;
  }

  for (eat(TOML_GAP); i < src.length; eat(TOML_GAP)) {
    if (take("[")) {
      const many = take("[");
      path = keys();
      need(many ? "]]" : "]");
      table = open(path, many);
      eat(TOML_SPACE);
      eat(TOML_COMMENT);
    } else {
      const at = pair(table);
      eat(TOML_SPACE);
      const note = eat(TOML_COMMENT)?.slice(1).trim();
      if (note) comments[[...path, ...at].join(".")] = note;
    }
    if (i < src.length && !/[\r\n]/.test(src[i])) fail("the end of the line");
  }

  return Object.defineProperty(root, "__comments", { value: comments });
}

/* ------------------- web-archive.txt ------------------- */

const REGISTRY_REPO = "overbrowsing/web-archive.txt";

const REGISTRY_HOME = "https://overbrowsing.com/web-archive.txt/registry";
const REGISTRY_HOME_FILES = `${REGISTRY_HOME}/files.json`;
const REGISTRY_CDN = `https://cdn.jsdelivr.net/gh/${REGISTRY_REPO}@main/registry`;
const REGISTRY_CDN_FILES = `https://data.jsdelivr.com/v1/packages/gh/${REGISTRY_REPO}@main?structure=flat`;
const REGISTRY_GITHUB = `https://raw.githubusercontent.com/${REGISTRY_REPO}/main/registry`;
const REGISTRY_GITHUB_FILES = `https://api.github.com/repos/${REGISTRY_REPO}/contents/registry?ref=main`;

const registryHome = { up: true };

async function archiveFiles(getJson) {
  for (const source of [REGISTRY_HOME_FILES, REGISTRY_CDN_FILES]) {
    try {
      const { files } = await getJson(source);
      const listed = files
        .map(({ name, hash }) => ({ id: /^\/registry\/([\w-]+)\/web-archive\.txt$/.exec(name)?.[1], hash }))
        .filter(({ id }) => id);
      if (listed.length) return listed;
    } catch {
      registryHome.up = false;
    }
  }

  const entries = await getJson(REGISTRY_GITHUB_FILES);
  return entries.filter(({ type }) => type === "dir").map(({ name }) => ({ id: name, hash: null }));
}

async function archiveText(id, getText, isCurrent = () => true) {
  for (const source of registryHome.up ? [REGISTRY_HOME, REGISTRY_CDN] : [REGISTRY_CDN]) {
    try {
      const text = await getText(`${source}/${id}/web-archive.txt`);
      if (await isCurrent(text)) return text;
    } catch (err) {
      if (source === REGISTRY_HOME) registryHome.up = false;
      else if (err.status === 404) throw err;
    }
  }
  return getText(`${REGISTRY_GITHUB}/${id}/web-archive.txt`);
}

const yearOf = value => +(/^\s*(\d{4})/.exec(value ?? "")?.[1] ?? 0) || null;

const yearSpan = value => {
  const [from, to] = String(value ?? "").split("/");
  return [yearOf(from), yearOf(to)];
};

function collectionFor({ collections = [] }, year) {
  const covers = ({ from, to }) => (from ?? 0) <= year && year <= (to ?? 9999);
  return (collections.find(covers) ?? collections[0])?.id;
}

const online = service => (service?.endpoint && (service.access ?? "online") === "online" ? service.endpoint : null);

function namesOf(name) {
  const parts = [].concat(name ?? []);
  const other = key => parts.find(part => part?.[key])?.[key] ?? null;
  return { name: parts.find(part => typeof part === "string") ?? null, english: other("en"), alternative: other("alt") };
}

function readArchive({ archive = {}, api = {}, replay = {}, __comments: notes = {} }) {
  const { organisation = {}, scope = {} } = archive;
  const established = yearOf(archive.established), [from, to] = yearSpan(scope.coverage);
  return {
    id: archive.id,
    ...namesOf(archive.name),
    website: archive.website,
    established,
    organisation: namesOf(organisation.name),
    locations: [].concat(organisation.location ?? []),
    domains: (scope.domains ?? []).map(domain => domain.toLowerCase().replace(/^\./, "")),
    crawl: [].concat(scope.crawl ?? []),
    legalDeposit: (scope.authority?.type ?? scope.authority) === "legal_deposit",
    coverage: { from: from ?? established, to },
    collections: (scope.collections ?? []).map(({ id, coverage }) => {
      const [start, end] = yearSpan(coverage);
      return { id, from: start, to: end };
    }),
    cdx: online(api.cdx?.query),
    timemap: online(api.memento?.timemap),
    timegate: online(api.memento?.timegate),
    replay: { raw: replay.raw ?? null, noToolbar: replay.no_toolbar ?? null, rewritten: replay.rewritten ?? null },
    limited: api.rate_limit,
    limitNote: notes["api.rate_limit"],
  };
}

const archiveCache = new Map();
const replayCache = new Map();
let listIdsPromise = null;

const archiveTitles = new Map();

const shortArchive = id => id.toUpperCase();

const KNOWN_NAMES = {
  euwa: "European Union Web Archive",
  gcwa: "Government of Canada Web Archive",
  nliwa: "National Library of Ireland Web Archive",
  nzwa: "New Zealand Web Archive",
  oszk: "National Széchényi Library Web Archive",
  proni: "PRONI Web Archive",
  sia: "Smithsonian Institution Archives",
};


const titleArchive = (id, archive) => {
  const short = shortArchive(id);
  const native = archive?.name || KNOWN_NAMES[id.toLowerCase()];
  if (!native) return { name: short, label: short, code: short, full: "" };
  const name = archive?.english || native;
  const extra =
    archive?.english && archive.english !== native ? native : short;
  return { name, label: `${name} (${extra})`, code: short, full: name };
};

const archiveLabel = name => {
  const { code, name: full } = archiveParts(name);
  return !full ? code : full.toLowerCase().startsWith(code.toLowerCase() + " ") ? full : `${code} ${full}`;
};

const archiveParts = name => {
  for (const title of archiveTitles.values())
    if (title.name === name || title.code === name)
      return { code: title.code, name: title.full };
  const code = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .map(word => word.match(/\p{L}/u)?.[0] || "")
    .join("")
    .slice(0, 6)
    .toUpperCase();
  return /^[A-Z0-9]{2,10}$/.test(name) ? { code: name, name: "" } : { code, name };
};

const read = async (url, type, options) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(10000), ...options });
  if (!res.ok) throw Object.assign(new Error(res.status), { status: res.status });
  return res[type]();
};

const listIds = () => {
  listIdsPromise ??= archiveFiles(url => read(url, "json", { cache: "no-cache" }))
    .then(files => files.map(({ id }) => id))
    .catch(err => {
      console.warn("Could not list the web-archive.txt registry:", err);
      return [];
    });
  return listIdsPromise;
};

const ARCHIVE_TTL = 7 * 86400000;

const storedArchive = id => {
  try {
    const saved = JSON.parse(localStorage.getItem(`strata:wat:${id}`));
    if (saved && Date.now() - saved.at < ARCHIVE_TTL) return saved.text;
  } catch {}
  return null;
};

const storeArchive = (id, text) => {
  try {
    localStorage.setItem(
      `strata:wat:${id}`,
      JSON.stringify({ at: Date.now(), text })
    );
  } catch {}
  return text;
};

const getArchive = id => {
  if (!archiveCache.has(id)) {
    const saved = storedArchive(id);
    archiveCache.set(
      id,
      (saved !== null
        ? Promise.resolve(saved)
        : archiveText(id, url => read(url, "text"))
            .then(text => storeArchive(id, text))
      )
        .then(text => readArchive(parseTOML(text)))
        .catch(err => {
          console.warn(
            `Could not load web-archive.txt descriptor for "${id}":`,
            err
          );
          return null;
        })
    );
  }
  return archiveCache.get(id);
};

const normaliseLabel = s =>
  ` ${s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `;

const resolveReplay = (archiveId, archiveLabel) => {
  const id = (archiveId || "").toLowerCase();
  const key = id ? `id:${id}` : (archiveLabel || "").toLowerCase();
  if (!key) return Promise.resolve(null);
  if (!replayCache.has(key))
    replayCache.set(key, lookupReplay(id, archiveLabel));
  return replayCache.get(key);
};

const lookupReplay = async (id, label) => {
  if (id) {
    const archive = await getArchive(id);
    if (archive) return { ...archive, id };
  }
  if (!label) return null;

  const direct = await getArchive(label.toLowerCase());
  if (direct) return { ...direct, id: label.toLowerCase() };

  const wanted = normaliseLabel(label);
  for (const registryId of await listIds()) {
    const archive = await getArchive(registryId);
    const names = archive
      ? [archive.id, archive.name, archive.english, archive.alternative].filter(Boolean)
      : [];
    if (names.some(name => normaliseLabel(name).includes(wanted))) {
      return { ...archive, id: registryId };
    }
  }
  return null;
};

const targetUrl = url => {
  if (/^https?:\/\//i.test(url)) return url;
  return url.includes("/") ? `https://${url}` : `https://${url}/`;
};

const replayUrl = (resolved, ts, url, mode = "noToolbar") => {
  const datetime = ts.padEnd(14, "0");
  const template = (REPLAY_FALLBACK[mode] || REPLAY_FALLBACK.noToolbar)
    .map(m => resolved?.replay?.[m])
    .find(Boolean);
  if (template) {
    return fill(template, {
      datetime,
      collection: collectionFor(resolved, +datetime.slice(0, 4)) ?? "",
      url: targetUrl(url),
    });
  }
  const suffix = { raw: "id_", noToolbar: "if_" }[mode] || "";
  return `https://web.archive.org/web/${datetime}${suffix}/${targetUrl(url)}`;
};

/* ------------------- Pluto ingest (worker) ------------------- */

const plutoIngest = hyparquet => {
  const ALIVE_STATES = new Set(["S0", "S1", "S2"]);
  const TABLE_PATTERNS = {
    urls: /(^|\/)urls(\/[^/]+)?\.parquet$/i,
    captures: /(^|\/)captures(\/[^/]+)?\.parquet$/i,
    events: /(^|\/)events(\/[^/]+)?\.parquet$/i,
  };
  const LARGE_RUN = 1500000;
  const SUMMARY_PATTERN = /(^|\/)summary\.parquet$/i;

  const COLUMNS = {
    summary: [
      "url_id",
      "url_type",
      "original_url",
      "current_state",
      "first_appearance",
      "last_appearance",
      "n_captures",
      "first_archive",
      "last_archive",
    ],
    urls: ["url_id", "original_url", "canonical_url"],
    captures: [
      "url_id",
      "archive",
      "capture_time",
      "memento_url",
      "digest",
      "content_length",
    ],
    events: ["url_id", "event_type", "event_end"],
  };

  const PARSERS = {
    timestampFromMilliseconds: value => Number(value),
    timestampFromMicroseconds: value => Number(value) / 1e3,
    timestampFromNanoseconds: value => Number(value) / 1e6,
  };

  const toMs = value => {
    if (value == null) return null;
    const ms =
      typeof value === "number"
        ? value
        : (value instanceof Date
            ? value
            : new Date(typeof value === "bigint" ? Number(value) : value)
          ).getTime();
    return Number.isNaN(ms) ? null : ms;
  };

  const monthIndex = ms => {
    const days = Math.floor(ms / 86400000) + 719468;
    const era = Math.floor(days / 146097);
    const doe = days - era * 146097;
    const yoe = Math.floor(
      (doe -
        Math.floor(doe / 1460) +
        Math.floor(doe / 36524) -
        Math.floor(doe / 146096)) /
        365
    );
    const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
    const mp = Math.floor((5 * doy + 2) / 153);
    const month = mp < 10 ? mp + 2 : mp - 10;
    const year = yoe + era * 400 + (month < 2 ? 1 : 0);
    return year * 12 + month;
  };

  const metadataCache = new WeakMap();

  const openParquet = async (file, wanted) => {
    const buffer = {
      byteLength: file.size,
      slice: (start, end) => file.slice(start, end).arrayBuffer(),
    };
    if (!metadataCache.has(file))
      metadataCache.set(
        file,
        hyparquet.parquetMetadataAsync(buffer, { initialFetchSize: 16384 })
      );
    const metadata = await metadataCache.get(file);
    const present = new Set(metadata.schema.map(element => element.name));
    const columns = wanted.filter(name => present.has(name));
    return { buffer, metadata, columns };
  };

  const readColumns = async (file, wanted) => {
    const { buffer, metadata, columns } = await openParquet(file, wanted);
    const length = Number(metadata.num_rows);
    const data = Object.fromEntries(
      wanted.map(name => [name, new Array(length).fill(null)])
    );
    await hyparquet.parquetRead({
      file: buffer,
      metadata,
      columns,
      parsers: PARSERS,
      onChunk: ({ columnName, columnData, rowStart }) => {
        const out = data[columnName];
        for (let i = 0; i < columnData.length; i++)
          out[rowStart + i] = columnData[i];
      },
    });
    return { length, data };
  };

  const rowCount = async file =>
    Number((await openParquet(file, [])).metadata.num_rows);

  const decoder = new TextDecoder();
  const RAW = { ...PARSERS, stringFromBytes: bytes => bytes };
  const text = value =>
    value instanceof Uint8Array ? decoder.decode(value) : value;

  const hashBytes = bytes => {
    let h = 2166136261;
    for (let i = 0; i < bytes.length; i++)
      h = Math.imul(h ^ bytes[i], 16777619);
    return h >>> 0;
  };

  const readFiltered = async (file, wanted, keys, test, onGroup, rawKeys) => {
    const { buffer, metadata, columns } = await openParquet(file, wanted);
    const data = Object.fromEntries(wanted.map(name => [name, []]));
    const rest = columns.filter(name => !keys.includes(name));
    const read = async (names, rowStart, rowEnd, raw) => {
      const out = Object.fromEntries(
        names.map(name => [name, new Array(rowEnd - rowStart).fill(null)])
      );
      const present = names.filter(name => columns.includes(name));
      if (present.length)
        await hyparquet.parquetRead({
          file: buffer,
          metadata,
          columns: present,
          rowStart,
          rowEnd,
          parsers: raw ? RAW : PARSERS,
          onChunk: ({ columnName, columnData, rowStart: first }) => {
            const target = out[columnName];
            for (let i = 0; i < columnData.length; i++) {
              const r = first + i - rowStart;
              if (r >= 0 && r < target.length) target[r] = columnData[i];
            }
          },
        });
      return out;
    };
    let start = 0;
    for (const [g, group] of metadata.row_groups.entries()) {
      const end = start + Number(group.num_rows);
      onGroup?.(g / metadata.row_groups.length);
      const head = await read(keys, start, end, rawKeys);
      const kept = [];
      for (let i = 0; i < end - start; i++) if (test(head, i)) kept.push(i);
      if (kept.length) {
        const tail = await read(rest, start, end, true);
        for (const name of wanted) {
          const source = keys.includes(name) ? head[name] : tail[name];
          for (const i of kept) data[name].push(text(source?.[i] ?? null));
        }
      }
      start = end;
    }
    return { length: data[wanted[0]].length, data };
  };

  const encoder = new TextEncoder();
  const ROOT = encoder.encode("root");

  const hostSpan = bytes => {
    const n = bytes.length;
    let start = 0;
    for (let i = 0; i + 2 < n && i < 16; i++)
      if (bytes[i] === 58 && bytes[i + 1] === 47 && bytes[i + 2] === 47) {
        start = i + 3;
        break;
      }
    let end = start;
    while (
      end < n &&
      bytes[end] !== 47 &&
      bytes[end] !== 63 &&
      bytes[end] !== 35
    )
      end++;
    let from = start;
    for (let i = start; i < end; i++) if (bytes[i] === 64) from = i + 1;
    let to = end;
    for (let i = end - 1; i >= from; i--) {
      if (bytes[i] === 58) {
        to = i;
        break;
      }
      if (bytes[i] < 48 || bytes[i] > 57) break;
    }
    return { from, to, end, n };
  };

  const lower = c => (c >= 65 && c <= 90 ? c + 32 : c);

  const hostHash = bytes => {
    const { from, to } = hostSpan(bytes);
    let h = 2166136261;
    for (let i = from; i < to; i++)
      h = Math.imul(h ^ lower(bytes[i]), 16777619);
    return h >>> 0;
  };

  const sameHost = (bytes, target) => {
    const { from, to } = hostSpan(bytes);
    if (to - from !== target.length) return false;
    for (let i = 0; i < target.length; i++)
      if (lower(bytes[from + i]) !== target[i]) return false;
    return true;
  };

  const asBytes = value =>
    value instanceof Uint8Array ? value : encoder.encode(value || "");

  const isRootType = value => {
    if (!(value instanceof Uint8Array)) return value === "root";
    return value.length === 4 && value.every((c, i) => c === ROOT[i]);
  };

  const isRootPath = bytes => {
    const { end, n } = hostSpan(bytes);
    return end === n || (bytes[end] === 47 && end + 1 === n);
  };

  let largeRun = null;

  const readSubset = async (run, keys, test, label, emit) => {
    const step = (from, to) => progress =>
      emit({
        type: "progress",
        label,
        progress: from + (to - from) * progress,
      });
    const summary = await readFiltered(
      run.summaryFile,
      COLUMNS.summary,
      keys,
      test,
      step(0, .4),
      true
    );
    const ids = new Set(summary.data.url_id);
    const hashes = new Set([...ids].map(id => hashBytes(asBytes(id))));
    const keep = (data, i) => {
      const bytes = data.url_id[i];
      if (!(bytes instanceof Uint8Array)) return ids.has(bytes);
      return hashes.has(hashBytes(bytes)) && ids.has(decoder.decode(bytes));
    };
    const captureTables = [];
    for (const file of await run.captures)
      captureTables.push(
        await readFiltered(
          file,
          COLUMNS.captures,
          ["url_id"],
          keep,
          step(.4, .95),
          true
        )
      );
    const urlTables = [
      { length: summary.length, data: { ...summary.data, canonical_url: [] } },
    ];
    emit({ type: "progress", label: "Loading", progress: .97 });
    const payload = capturesPayload(
      urlTables,
      captureTables,
      statesFromSummary(summary)
    );
    const result = payload.rows ? payload : summaryPayload(summary);
    result.large = true;
    return { summary, result };
  };

  const readLargeRun = async (summaryFile, files, emit) => {
    largeRun = { summaryFile, ...files };
    const typed = (await openParquet(summaryFile, ["url_type"])).columns.length;
    const counts = new Map();
    const { summary, result } = await readSubset(
      largeRun,
      typed ? ["url_type", "original_url"] : ["original_url"],
      (data, i) => {
        const url = data.original_url[i];
        if (!url) return false;
        const bytes = asBytes(url);
        const h = hostHash(bytes);
        counts.set(h, (counts.get(h) || 0) + 1);
        return typed ? isRootType(data.url_type[i]) : isRootPath(bytes);
      },
      "Reading URLs",
      emit
    );
    const hostCounts = [];
    for (const url of summary.data.original_url) {
      const bytes = asBytes(url);
      const { from, to } = hostSpan(bytes);
      const name = decoder.decode(bytes.subarray(from, to)).toLowerCase();
      hostCounts.push([name, counts.get(hostHash(bytes)) || 0]);
    }
    emit({ type: "hostCounts", payload: { counts: hostCounts } });
    return result;
  };

  const query = async (request, emit) => {
    if (request.op !== "host" || !largeRun) return;
    const target = encoder.encode(request.host.toLowerCase());
    const { result } = await readSubset(
      largeRun,
      ["original_url"],
      (data, i) =>
        data.original_url[i] && sameHost(data.original_url[i], target),
      `Reading ${request.host}`,
      emit
    );
    result.isolated = request.host;
    emit({ type: "isolated", payload: result }, transferables(result));
  };

  const readAllColumns = async (files, wanted) => {
    return Promise.all(files.map(file => readColumns(file, wanted)));
  };

  const classify = entries => {
    const tables = { urls: [], captures: [], events: [] };
    let summary = null;
    for (const entry of entries) {
      const table = Object.keys(TABLE_PATTERNS).find(name =>
        TABLE_PATTERNS[name].test(entry.path)
      );
      if (table) tables[table].push(entry);
      else if (SUMMARY_PATTERN.test(entry.path)) summary = entry;
    }
    return { tables, summary };
  };

  const indexer = () => {
    const index = new Map();
    const values = [];
    const of = value => {
      let i = index.get(value);
      if (i === undefined) {
        i = values.length;
        index.set(value, i);
        values.push(value);
      }
      return i;
    };
    return { of, values };
  };

  const summaryPayload = summary => {
    const { length, data } = summary;
    const archives = indexer();
    const keep = [];
    for (let i = 0; i < length; i++) {
      if (
        toMs(data.first_appearance[i]) !== null &&
        toMs(data.last_appearance[i]) !== null
      )
        keep.push(i);
    }
    const n = keep.length;
    const payload = {
      rows: n,
      urls: new Array(n),
      urlIds: new Array(n),
      url: new Uint32Array(n),
      archive: new Uint16Array(n),
      first: new Float64Array(n),
      last: new Float64Array(n),
      captures: new Uint32Array(n),
      live: new Uint8Array(n),
      hasMementos: false,
    };
    keep.forEach((i, r) => {
      payload.urls[r] = data.original_url[i] || "";
      payload.urlIds[r] = data.url_id[i] || "";
      payload.url[r] = r;
      payload.archive[r] = archives.of(
        data.last_archive[i] || data.first_archive[i] || ""
      );
      payload.first[r] = toMs(data.first_appearance[i]);
      payload.last[r] = toMs(data.last_appearance[i]);
      payload.captures[r] = Number(data.n_captures[i] ?? 0);
      payload.live[r] = ALIVE_STATES.has(data.current_state[i]) ? 1 : 0;
    });
    payload.archives = archives.values;
    return payload;
  };

  const statesFromSummary = summary => {
    const states = new Map();
    const { length, data } = summary;
    for (let i = 0; i < length; i++)
      states.set(data.url_id[i], data.current_state[i]);
    return states;
  };

  const statesFromEvents = tables => {
    const latest = new Map();
    let checkedMs = null;
    for (const { length, data } of tables) {
      for (let i = 0; i < length; i++) {
        const type = data.event_type[i];
        if (!type?.startsWith("state_")) continue;
        const endMs = toMs(data.event_end[i]) ?? -Infinity;
        if (Number.isFinite(endMs) && endMs > (checkedMs ?? -Infinity))
          checkedMs = endMs;
        const prev = latest.get(data.url_id[i]);
        if (!prev || endMs >= prev.endMs)
          latest.set(data.url_id[i], { endMs, state: type.slice(6) });
      }
    }
    const states = new Map(
      [...latest].map(([urlId, { state }]) => [urlId, state])
    );
    states.checkedMs = checkedMs;
    return states;
  };

  const capturesPayload = (urlTables, captureTables, states) => {
    const urls = indexer();
    const originals = [];
    for (const { length, data } of urlTables) {
      for (let i = 0; i < length; i++) {
        const u = urls.of(data.url_id[i]);
        originals[u] = data.original_url[i] || data.canonical_url[i] || "";
      }
    }

    const archives = indexer();
    const rowKeys = new Map();
    const rowUrl = [];
    const rowArchive = [];
    const rowCaptures = [];
    const rowMementos = [];
    let total = 0;
    for (const { length } of captureTables) total += length;
    const captureRow = new Int32Array(total);
    const captureTime = new Float64Array(total);
    const captureKey = new Int32Array(total).fill(-1);
    const contents = indexer();
    const overrideAt = [];
    const overrideUrl = [];

    let k = 0;
    let lastId = null;
    let lastArchive = null;
    let u = -1;
    let a = -1;
    let r = -1;
    for (const { length, data } of captureTables) {
      const { url_id: ids, archive: archiveIds } = data;
      const { capture_time: times, memento_url: mementoUrls } = data;
      const { digest: digests, content_length: lengths } = data;
      for (let i = 0; i < length; i++, k++) {
        const id = ids[i];
        const archive = archiveIds[i] || "";
        if (u < 0 || id !== lastId) {
          lastId = id;
          u = urls.of(id);
          if (originals[u] === undefined) originals[u] = "";
          r = -1;
        }
        if (a < 0 || archive !== lastArchive) {
          lastArchive = archive;
          a = archives.of(archive);
          r = -1;
        }
        if (r < 0) {
          const key = u * 65536 + a;
          r = rowKeys.get(key);
          if (r === undefined) {
            r = rowUrl.length;
            rowKeys.set(key, r);
            rowUrl.push(u);
            rowArchive.push(a);
            rowCaptures.push(0);
            rowMementos.push(0);
          }
        }
        rowCaptures[r]++;
        const ms = toMs(times[i]);
        if (ms === null) {
          captureRow[k] = -1;
          continue;
        }
        captureRow[k] = r;
        captureTime[k] = ms;
        const digest = digests?.[i];
        const length = lengths?.[i];
        if (digest) captureKey[k] = contents.of(digest);
        else if (Number(length) > 0)
          captureKey[k] = contents.of(`length:${length}`);
        rowMementos[r]++;
        const url = mementoUrls[i];
        if (url && url !== originals[u]) {
          overrideAt.push(k);
          overrideUrl.push(url);
        }
      }
    }

    const rowCount = rowUrl.length;
    const start = new Uint32Array(rowCount + 1);
    for (let r = 0; r < rowCount; r++) start[r + 1] = start[r] + rowMementos[r];
    const fill = start.slice(0, rowCount);
    const times = new Float64Array(start[rowCount]);
    const keys = new Int32Array(start[rowCount]);
    const override = new Map();
    let o = 0;
    for (let c = 0; c < total; c++) {
      const r = captureRow[c];
      if (r < 0) continue;
      const pos = fill[r]++;
      times[pos] = captureTime[c];
      keys[pos] = captureKey[c];
      if (o < overrideAt.length && overrideAt[o] === c)
        override.set(pos, overrideUrl[o++]);
    }

    for (let r = 0; r < rowCount; r++) {
      const s = start[r];
      const e = start[r + 1];
      let sorted = true;
      for (let i = s + 1; i < e; i++)
        if (times[i] < times[i - 1]) {
          sorted = false;
          break;
        }
      if (sorted) continue;
      const order = [];
      for (let i = s; i < e; i++) order.push(i);
      order.sort((a, b) => times[a] - times[b] || a - b);
      const t = order.map(i => times[i]);
      const q = order.map(i => keys[i]);
      const u = order.map(i => override.get(i));
      for (let i = s; i < e; i++) {
        times[i] = t[i - s];
        keys[i] = q[i - s];
        if (u[i - s] === undefined) override.delete(i);
        else override.set(i, u[i - s]);
      }
    }

    const changed = new Uint8Array(times.length).fill(1);
    const rowsOfUrl = new Map();
    for (let r = 0; r < rowCount; r++) {
      const list = rowsOfUrl.get(rowUrl[r]);
      if (list) list.push(r);
      else rowsOfUrl.set(rowUrl[r], [r]);
    }
    for (const rows of rowsOfUrl.values()) {
      const positions = [];
      for (const r of rows)
        for (let i = start[r]; i < start[r + 1]; i++) positions.push(i);
      if (rows.length > 1) positions.sort((a, b) => times[a] - times[b]);
      let previous = -1;
      for (const i of positions) {
        const key = keys[i];
        if (key >= 0 && key === previous) changed[i] = 0;
        if (key >= 0) previous = key;
      }
    }

    const kept = [];
    for (let r = 0; r < rowCount; r++) if (rowMementos[r]) kept.push(r);
    const n = kept.length;
    const payload = {
      rows: n,
      urls: originals,
      urlIds: urls.values,
      url: new Uint32Array(n),
      archive: new Uint16Array(n),
      first: new Float64Array(n),
      last: new Float64Array(n),
      captures: new Uint32Array(n),
      mStart: new Uint32Array(n),
      mEnd: new Uint32Array(n),
      live: new Uint8Array(urls.values.length),
      archives: archives.values,
      hasMementos: true,
      times,
      changed,
      collectedMs: states.checkedMs ?? null,
    };
    kept.forEach((r, i) => {
      payload.url[i] = rowUrl[r];
      payload.archive[i] = rowArchive[r];
      payload.captures[i] = rowCaptures[r];
      payload.mStart[i] = start[r];
      payload.mEnd[i] = start[r + 1];
      payload.first[i] = times[start[r]];
      payload.last[i] = times[start[r + 1] - 1];
    });
    urls.values.forEach((id, u) => {
      payload.live[u] = ALIVE_STATES.has(states.get(id)) ? 1 : 0;
    });

    const positions = [...override.keys()].sort((a, b) => a - b);
    payload.overrideAt = Uint32Array.from(positions);
    payload.overrideUrl = positions.map(pos => override.get(pos));

    const months = new Map();
    for (let i = 0; i < times.length; i++) {
      const m = monthIndex(times[i]);
      months.set(m, (months.get(m) || 0) + 1);
    }
    payload.months = Int32Array.from(months.keys());
    payload.monthCounts = Uint32Array.from(months.values());
    return payload;
  };

  const withUncaptured = (payload, summary) => {
    if (!summary?.length) return payload;
    const seen = new Set(payload.urlIds);
    const { data } = summary;
    const extra = [];
    for (let i = 0; i < summary.length; i++)
      if (
        !seen.has(data.url_id[i]) &&
        toMs(data.first_appearance[i]) !== null &&
        toMs(data.last_appearance[i]) !== null
      )
        extra.push(i);
    if (!extra.length) return payload;
    const n = payload.rows + extra.length;
    const grow = (Type, source) => {
      const out = new Type(n);
      out.set(source);
      return out;
    };
    const next = {
      ...payload,
      rows: n,
      url: grow(Uint32Array, payload.url),
      archive: grow(Uint16Array, payload.archive),
      first: grow(Float64Array, payload.first),
      last: grow(Float64Array, payload.last),
      captures: grow(Uint32Array, payload.captures),
      mStart: grow(Int32Array, payload.mStart),
      mEnd: grow(Int32Array, payload.mEnd),
      live: new Uint8Array(payload.urlIds.length + extra.length),
    };
    next.live.set(payload.live);
    const archives = [...payload.archives];
    extra.forEach((i, k) => {
      const r = payload.rows + k;
      const u = next.urlIds.length;
      next.urls[u] = data.original_url[i] || "";
      next.urlIds[u] = data.url_id[i] || "";
      next.live[u] = ALIVE_STATES.has(data.current_state[i]) ? 1 : 0;
      const raw = data.last_archive[i] || data.first_archive[i] || "";
      let a = archives.indexOf(raw);
      if (a < 0) a = archives.push(raw) - 1;
      next.url[r] = u;
      next.archive[r] = a;
      next.first[r] = toMs(data.first_appearance[i]);
      next.last[r] = toMs(data.last_appearance[i]);
      next.captures[r] = Number(data.n_captures[i] ?? 0);
      next.mStart[r] = -1;
      next.mEnd[r] = -1;
    });
    next.archives = archives;
    return next;
  };

  const transferables = payload =>
    Object.values(payload)
      .filter(value => ArrayBuffer.isView(value))
      .map(view => view.buffer);

  const ingest = async (request, emit) => {
    const send = (type, payload) =>
      emit({ type, payload }, payload ? transferables(payload) : []);

    if (request.kind === "file") {
      const total = await rowCount(request.file);
      if (total > LARGE_RUN)
        return send(
          "full",
          await readLargeRun(request.file, { captures: [] }, emit)
        );
      const summary = await readColumns(request.file, COLUMNS.summary);
      if (!summary.length || summary.data.current_state.every(v => v == null))
        throw new Error(
          "This .parquet file doesn't look like a Pluto summary.parquet (expected columns like " +
            "url_id and current_state). For full per-archive detail, choose Pluto's whole " +
            "results folder instead."
        );
      return send("full", summaryPayload(summary));
    }

    const remote = request.kind === "remote";
    const entries = remote
      ? request.paths.map(path => ({ path, file: null }))
      : request.entries;
    const download = { total: 0, loaded: 0, sent: 0, sizes: new Map() };
    const report = () => {
      if (!download.total) return;
      const now = Date.now();
      if (now - download.sent < 80 && download.loaded < download.total) return;
      download.sent = now;
      emit({
        type: "progress",
        label: "Loading",
        progress: .9 * Math.min(1, download.loaded / download.total),
      });
    };
    const measure = async list => {
      if (request.sizes) {
        for (const entry of list)
          download.sizes.set(entry.path, request.sizes[entry.path] || 0);
        download.total = list.reduce(
          (sum, entry) => sum + (request.sizes[entry.path] || 0),
          0
        );
        return;
      }
      const sizes = await Promise.all(
        list.map(entry =>
          fetch(request.base + entry.path, { method: "HEAD" })
            .then(res => Number(res.headers.get("content-length")) || 0)
            .catch(() => 0)
        )
      );
      if (sizes.some(size => !size)) return;
      list.forEach((entry, i) => download.sizes.set(entry.path, sizes[i]));
      download.total = sizes.reduce((sum, size) => sum + size, 0);
    };
    const load = async entry => {
      if (entry.file) return entry.file;
      const res = await fetch(request.base + entry.path);
      if (!res.ok) throw new Error(`${entry.path} responded ${res.status}`);
      if (!res.body || !download.sizes.has(entry.path)) {
        const blob = await res.blob();
        download.loaded += download.sizes.get(entry.path) || 0;
        report();
        return blob;
      }
      const reader = res.body.getReader();
      const parts = [];
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        download.loaded += value.length;
        report();
      }
      return new Blob(parts);
    };
    const rangedFile = entry => {
      const url = request.base + entry.path;
      let whole = null;
      const read = async (start, end) => {
        if (whole) return (await whole).slice(start, end);
        const res = await fetch(url, {
          headers: { Range: `bytes=${start}-${end - 1}` },
        });
        if (!res.ok) throw new Error(`${entry.path} responded ${res.status}`);
        if (res.status === 206 && res.headers.get("content-encoding")) {
          whole ||= fetch(url).then(full => full.arrayBuffer());
          const all = await whole;
          download.loaded += all.byteLength;
          report();
          return all.slice(start, end);
        }
        if (res.status === 200) {
          whole ||= res.arrayBuffer();
          const all = await whole;
          download.loaded += all.byteLength;
          report();
          return all.slice(start, end);
        }
        if (!res.body) {
          const part = await res.arrayBuffer();
          download.loaded += part.byteLength;
          report();
          return part;
        }
        const part = new Uint8Array(end - start);
        const reader = res.body.getReader();
        let offset = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          part.set(value, offset);
          offset += value.length;
          download.loaded += value.length;
          report();
        }
        return part.buffer.slice(0, offset);
      };
      return {
        size: download.sizes.get(entry.path),
        slice: (start, end) => ({ arrayBuffer: () => read(start, end) }),
      };
    };
    const loadAll = list => {
      const files = Promise.all(list.map(load));
      files.catch(() => {});
      return files;
    };

    const { tables, summary: summaryEntry } = classify(entries);
    if (!tables.captures.length && !summaryEntry) return send("none");

    emit({ type: "progress", label: "Loading" });
    if (remote)
      await measure([
        ...(summaryEntry ? [summaryEntry] : []),
        ...tables.captures,
      ]);
    const ranged =
      remote && request.ranges && summaryEntry && download.sizes.size > 0;
    const summaryFile = !summaryEntry
      ? null
      : ranged
        ? rangedFile(summaryEntry)
        : await load(summaryEntry);
    const trimTotal = async (file, entry, wanted) => {
      const { metadata, columns } = await openParquet(file, wanted);
      let needed = 0;
      for (const group of metadata.row_groups)
        for (const chunk of group.columns)
          if (columns.includes(chunk.meta_data.path_in_schema[0]))
            needed += Number(chunk.meta_data.total_compressed_size);
      download.total += needed - download.sizes.get(entry.path);
    };
    if (ranged) {
      const before = download.loaded;
      await trimTotal(summaryFile, summaryEntry, COLUMNS.summary);
      download.total += download.loaded - before;
    }
    if (summaryFile && (await rowCount(summaryFile)) <= LARGE_RUN) {
      const { data } = await readColumns(summaryFile, [
        "first_archive",
        "last_archive",
      ]);
      emit({
        type: "archives",
        ids: [...new Set([...data.first_archive, ...data.last_archive])].filter(
          Boolean
        ),
      });
    }
    let capturesLoad = null;
    const rangedCaptures = async () => {
      const files = [];
      for (const entry of tables.captures) {
        const file = rangedFile(entry);
        const before = download.loaded;
        await trimTotal(file, entry, COLUMNS.captures);
        download.total += download.loaded - before;
        files.push(file);
      }
      return files;
    };
    const startCaptures = () =>
      (capturesLoad ||= ranged ? rangedCaptures() : loadAll(tables.captures));
    if (!ranged) startCaptures();
    const total = summaryFile ? await rowCount(summaryFile) : 0;
    if (total > LARGE_RUN)
      return send(
        "full",
        await readLargeRun(summaryFile, { captures: startCaptures() }, emit)
      );
    const summary = summaryFile
      ? await readColumns(summaryFile, COLUMNS.summary)
      : null;
    if (!tables.captures.length) return send("full", summaryPayload(summary));
    if (summary?.length) send("summary", summaryPayload(summary));

    const useSummary = Boolean(summary?.length);
    const pending = {
      urls: useSummary ? Promise.resolve([]) : loadAll(tables.urls),
      captures: startCaptures(),
    };
    const captureTables = await pending.captures.then(files =>
      readAllColumns(files, COLUMNS.captures)
    );
    emit({ type: "progress", label: "Loading", progress: .95 });
    const urlTables = useSummary
      ? [
          {
            length: summary.length,
            data: { ...summary.data, canonical_url: [] },
          },
        ]
      : await pending.urls.then(files => readAllColumns(files, COLUMNS.urls));
    let states = summary ? statesFromSummary(summary) : new Map();
    if (!states.size && tables.events.length)
      states = statesFromEvents(
        await readAllColumns(await loadAll(tables.events), COLUMNS.events)
      );

    emit({ type: "progress", label: "Loading", progress: .97 });
    const payload = capturesPayload(urlTables, captureTables, states);
    if (payload.rows) return send("full", withUncaptured(payload, summary));
    return send("full", summary ? summaryPayload(summary) : null);
  };

  return { ingest, query };
};

/* ------------------- Pluto ingest ------------------- */

const Pluto = (() => {
  const REGISTRY_PATTERN = /(^|\/)registry\/([^/]+)\/web-archive\.txt$/i;

  const bareId = id => (id || "").replace(/^archive:/i, "").toLowerCase();
  const stripScheme = url => (url || "").replace(/^https?:\/\//i, "");

  const registryFiles = entries => {
    const registry = new Map();
    for (const { path, file } of entries) {
      const match = path.match(REGISTRY_PATTERN);
      if (match) registry.set(match[2].toLowerCase(), file);
    }
    return registry;
  };

  const archiveNames = async (ids, registry) => {
    await Promise.all(
      [...new Set(ids)].filter(Boolean).map(async id => {
        const key = bareId(id);
        const known = archiveTitles.get(key);
        if (known && known.label !== shortArchive(key)) return;
        const localFile = registry.get(key);
        let archive = null;
        if (localFile) {
          try {
            archive = readArchive(parseTOML(await localFile.text()));
          } catch {}
        }
        if (!archive?.name) archive = await getArchive(key);
        archiveTitles.set(key, titleArchive(key, archive));
      })
    );
  };

  const knownNames = ids =>
    new Map(
      ids.map(id => [
        id,
        archiveTitles.get(bareId(id))?.name || shortArchive(bareId(id)),
      ])
    );

  const hostsFromPayload = (payload, names) => {
    const { rows, urls, urlIds, url, archive, first, last, captures, live } =
      payload;
    const sources = payload.archives.map(raw => {
      const archiveId = bareId(raw);
      return {
        name:
          names.get(raw) ||
          (archiveId ? archiveId.toUpperCase() : "Unspecified"),
        archiveId,
      };
    });
    const list = new Array(rows);
    for (let i = 0; i < rows; i++) {
      const u = url[i];
      const original = urls[u] || "";
      const host = stripScheme(original) || urlIds[u] || "";
      const source = sources[archive[i]];
      list[i] = {
        id: i,
        host,
        url: original,
        firstMs: first[i],
        lastMs: last[i],
        captures: captures[i],
        live: live[u] === 1,
        archive: source.name,
        archiveId: source.archiveId,
        key: host.toLowerCase(),
        inkWeight: inkWeightFor(captures[i]),
        row: null,
        scope: "",
        archives: null,
        parts: null,
        mStart: payload.hasMementos ? payload.mStart[i] : -1,
        mEnd: payload.hasMementos ? payload.mEnd[i] : -1,
        mementos: null,
      };
    }
    return list;
  };

  let worker = null;
  let workerURL = null;
  let inline = null;

  const workerSource = () => `const hyparquet = (${hyparquetLibrary})();
const { ingest, query } = (${plutoIngest})(hyparquet);
self.onmessage = async (event) => {
  try {
    await (event.data.op ? query : ingest)(event.data, (message, transfer) =>
      self.postMessage(message, transfer)
    );
  } catch (err) {
    self.postMessage({ type: "error", message: err.message || String(err) });
  }
};`;

  const startWorker = () => {
    workerURL ||= URL.createObjectURL(
      new Blob([workerSource()], { type: "text/javascript" })
    );
    return new Worker(workerURL);
  };

  let inlineHandle = null;

  const send = request => {
    if (worker) return worker.postMessage(request);
    if (inline && inlineHandle) inline.query(request, inlineHandle);
  };

  const run = (request, onMessage) => {
    worker?.terminate();
    worker = null;
    inlineHandle = null;
    return new Promise((resolve, reject) => {
      const handle = message => {
        if (message.type === "error") return reject(new Error(message.message));
        onMessage(message);
        if (message.type === "full" || message.type === "none") resolve();
      };
      const runInline = () =>
        Promise.resolve()
          .then(() => {
            inline ||= plutoIngest(hyparquetLibrary());
            inlineHandle = handle;
            return inline.ingest(request, handle);
          })
          .catch(reject);
      let started;
      try {
        started = startWorker();
      } catch {
        return runInline();
      }
      worker = started;
      started.onmessage = event => {
        const { type } = event.data;
        const keep = type === "full" && event.data.payload?.large;
        if (!keep && (type === "full" || type === "none" || type === "error")) {
          started.terminate();
          if (worker === started) worker = null;
        }
        handle(event.data);
      };
      started.onerror = event => {
        event.preventDefault();
        started.terminate();
        if (worker === started) worker = null;
        runInline();
      };
      started.postMessage(request);
    });
  };

  return {
    cancel: () => {
      worker?.terminate();
      worker = null;
    },
    registryFiles,
    archiveNames,
    knownNames,
    hostsFromPayload,
    run,
    send,
  };
})();

/* ------------------- Data loading ------------------- */

let ingestId = 0;
let pendingData = null;
let mementoStore = null;

const loadingName = $("loading-name");
const loadingBar = $("loading-bar");
const loadingMsg = $("loading-msg");
document.body.classList.add("no-data");

let loadingText = "Loading…";
let loadingPct = -1;
let loadingHook = null;

const fmtDur = s => s < 60 ? Math.max(1, Math.round(s)) + "s" : Math.floor(s / 60) + "m " + Math.round(s % 60) + "s";

let loadingStart = 0;

const setProgress = (label, progress) => {
  if (!label) {
    loadingText = "";
    loadingPct = -1;
    loadingStart = 0;
  } else {
    if (!loadingStart) loadingStart = performance.now();
    if (progress != null)
      loadingPct = Math.max(loadingPct, Math.round(progress * 100));
    loadingText = `Loading…${loadingPct >= 0 ? ` ${loadingPct}%` : ""}`;
  }
  document.body.classList.toggle("loading", Boolean(label));
  loadingHook?.();
  if (loadingPct < 0) {
    loadingMsg.innerHTML = '<span class="dots">Loading</span>';
    loadingBar.classList.add("indet");
    loadingBar.firstElementChild.style.width = "";
  } else {
    const f = loadingPct / 100;
    const el = (performance.now() - loadingStart) / 1000;
    const eta = f > .03 && el > 2 ? ` · Estimated time ${fmtDur(el / f - el)}` : "";
    loadingMsg.textContent = `Loading ${loadingPct}%${eta}`;
    loadingBar.classList.remove("indet");
    loadingBar.firstElementChild.style.width = `${loadingPct}%`;
  }
  updateSearchPlaceholder();
};

$("cancel-loading-button").addEventListener("click", () => {
  ingestId++;
  Pluto.cancel();
  setProgress(null);
  if (hosts.length) {
    document.body.classList.remove("no-data");
    refresh();
  }
  updateSearchPlaceholder();
});

const requestName = request =>
  request.kind === "file"
    ? request.file.name
    : request.kind === "folder"
      ? request.entries[0]?.path.split("/")[0]
      : DEFAULT_DATA_DIR.split("/").filter(Boolean).pop();

const LOCKED_CONTROLS = ".app-header .picker__button, #url-search";

for (const type of ["mousedown", "click", "keydown"])
  document.addEventListener(
    type,
    e => {
      if (!loadingText || !e.target.closest?.(LOCKED_CONTROLS)) return;
      e.preventDefault();
      e.stopPropagation();
    },
    true
  );

let siteBase = "";
const summaryEl = $("archive-summary");
for (const el of document.querySelectorAll("[data-year]")) el.textContent = new Date().getFullYear();
const updateSummary = () => {
  if (!hosts.length) {
    summaryEl.textContent = "See how the web was archived, one URL at a time.";
    return;
  }
  const plural = (n, unit) => `${n.toLocaleString()} ${unit}${n === 1 ? "" : "s"}`;
  const urls = visible.length === mergedHosts.length
    ? plural(mergedHosts.length, "URL")
    : `${visible.length.toLocaleString()} of ${plural(mergedHosts.length, "URL")}`;
  const captures = visible.reduce(
    (sum, h) => sum + (selectedArchives.size === allArchives.length ? h.captures || 0 : chartSegments(h).reduce((s, seg) => s + (seg.captures || 0), 0)),
    0
  );
  const first = new Date(fullStart).getUTCFullYear();
  const last = new Date(fullEnd).getUTCFullYear();
  summaryEl.textContent = [
    siteBase,
    urls,
    plural(captures, "capture"),
    plural(selectedArchives.size, "archive"),
    first === last ? first : `${first}–${last}`,
  ].filter(Boolean).join(" · ");
};

const updateSearchPlaceholder = () => {
  searchInput.placeholder =
    loadingText ||
    (hosts.length
      ? `Search (${visible.length.toLocaleString()} URLs)`
      : "Search");
  updateSummary();
};

const ingest = async (
  request,
  { upload = false, registry: extra = [] } = {}
) => {
  const id = ++ingestId;
  loadingName.textContent = requestName(request) || "Strata";
  const registry = Pluto.registryFiles(request.entries || extra);
  let shown = false;
  let recognised = false;
  let chain = Promise.resolve();

  const receive = async message => {
    if (id !== ingestId) return;
    if (message.type === "progress")
      return setProgress(message.label, message.progress);
    if (message.type === "full" || message.type === "none") setProgress(null);
    if (message.type === "none") return;
    if (message.type === "archives") {
      Pluto.archiveNames(message.ids, registry);
      return;
    }
    if (message.type === "hostCounts") {
      hostCounts = new Map(message.payload.counts);
      return;
    }
    recognised = true;
    const payload = message.payload;
    if (!payload?.rows) return;
    const names = Pluto.knownNames(payload.archives);
    Pluto.archiveNames(payload.archives, registry).then(() => {
      if (id === ingestId) renameArchives();
    });
    if (message.type === "isolated") {
      document.body.classList.remove("waiting");
      return showIsolated(payload.isolated, {
        list: Pluto.hostsFromPayload(payload, names),
        store: payload.hasMementos
          ? {
              times: payload.times,
              overrideAt: payload.overrideAt,
              overrideUrl: payload.overrideUrl,
              changed: payload.changed,
            }
          : null,
        histogram: payload.months
          ? { months: payload.months, counts: payload.monthCounts }
          : null,
        collectedMs: payload.collectedMs ?? null,
      });
    }
    const data = {
      list: Pluto.hostsFromPayload(payload, names),
      store: payload.hasMementos
        ? {
            times: payload.times,
            overrideAt: payload.overrideAt,
            overrideUrl: payload.overrideUrl,
            changed: payload.changed,
          }
        : null,
      histogram: payload.months
        ? { months: payload.months, counts: payload.monthCounts }
        : null,
      collectedMs: payload.collectedMs ?? null,
    };
    largeBase = payload.large ? data : null;
    isolatedHost = null;
    if (!payload.large) hostCounts = null;
    updateIsolationNotice();
    if (shown) return replaceData(data);
    shown = true;
    if (upload) {
      searchInput.value = "";
      popover.style.display = "none";
      setViewMode("timeline-date");
    }
    applyData(data);
    if (upload)
      requestAnimationFrame(() =>
        viewport.scrollTo({ left: 0, top: 0, behavior: "instant" })
      );
  };

  await Pluto.run(request, message => {
    chain = chain.then(() => receive(message));
  });
  await chain;
  if (id !== ingestId) return;
  setProgress(null);
  updateSearchPlaceholder();
  if (upload && !recognised)
    alert(
      "That doesn't look like Pluto data — choose Pluto's results folder, or drop its summary.parquet."
    );
  else if (upload && !shown) alert("No usable rows found in that folder.");
};

const probeDataFiles = async base => {
  let ranges = false;
  const sizes = await Promise.all(
    DEMO_FILES.map(name =>
      fetch(base + name, { method: "HEAD" })
        .then(res => {
          if (!res.ok) return -1;
          const encoded = Boolean(res.headers.get("content-encoding"));
          if (res.headers.get("accept-ranges") === "bytes" && !encoded)
            ranges = true;
          const size = Number(res.headers.get("content-length")) || 0;
          return encoded ? Math.round(size * 1.2) : size;
        })
        .catch(() => -1)
    )
  );
  if (sizes[0] < 0) return null;
  const found = DEMO_FILES.filter((_, i) => sizes[i] >= 0);
  return {
    paths: found,
    sizes: sizes.every(size => size > 0)
      ? Object.fromEntries(DEMO_FILES.map((name, i) => [name, sizes[i]]))
      : null,
    ranges,
  };
};

const loadDefaultData = async () => {
  try {
    const base = new URL(DEFAULT_DATA_DIR, location.href).href;
    const probed = await probeDataFiles(base);
    await ingest({
      kind: "remote",
      base,
      ...(probed ?? { paths: DEMO_FILES }),
    });
    openLink();
  } catch (err) {
    console.error("Could not load the default Pluto data:", err);
    setProgress(null);
    updateSearchPlaceholder();
  }
};

const setData = ({ list, store, histogram, collectedMs: collected }) => {
  document.body.classList.remove("no-data");
  hosts = list;
  mementoStore = store;
  sortedCache.clear();
  chartCache.clear();

  stopIntro();
  mergedHosts = mergeByHost(hosts);
  classifyScopes(mergedHosts);
  fullStart = Infinity;
  fullEnd = -Infinity;
  for (const host of hosts) {
    if (host.firstMs < fullStart) fullStart = host.firstMs;
    if (host.lastMs > fullEnd) fullEnd = host.lastMs;
  }
  collectedMs = Math.max(fullEnd, collected ?? -Infinity);
  fullEnd = collectedMs;

  buildArchiveFilter();
  buildScopeFilter();
  buildOverviewData(histogram);
  computeLabelReserve();
  computeVisible();
  updateSearchPlaceholder();
};

const applyData = data => {
  pendingData = null;
  setData(data);
  fitInitialScale();
  layout();
  playIntro();
};

const replaceData = data => {
  if (playingIntro && pendingIntro) return applyData(data);
  if (playingIntro) {
    pendingData = data;
    updateSearchPlaceholder();
    return;
  }
  pendingData = null;
  const before = {
    px: pxPerYear,
    row: rowHeight,
    left: viewport.scrollLeft,
    top: viewport.scrollTop,
    start: fullStart,
    scopes: [...selectedScopes],
    archives:
      selectedArchives.size === allArchives.length
        ? null
        : [...selectedArchives],
  };
  setData(data);
  selectScopes(before.scopes);
  if (before.archives)
    selectArchives(before.archives.filter(name => allArchives.includes(name)));
  computeVisible();
  updateSearchPlaceholder();
  pxPerYear = before.px;
  rowHeight = clamp(before.row, ROW_MIN_H, maxRowHeight(visible.length));
  renderActiveView();
  viewport.scrollLeft = before.left + (dateToX(before.start) - PLOT_EDGE_PAD);
  viewport.scrollTop = before.top;
};

const mementoCache = [];

const mementosOf = host => {
  if (host.mementos) return host.mementos;
  let list;
  if (host.parts && host.parts.length > 1) {
    list = [];
    for (const part of host.parts)
      for (const memento of mementosOf(part)) list.push(memento);
    list.sort((a, b) => a.ms - b.ms);
  } else if (host.parts) {
    list = mementosOf(host.parts[0]);
  } else if (host.mStart >= 0 && mementoStore) {
    const { times, overrideAt, overrideUrl, changed } = mementoStore;
    let o = lowerBound(overrideAt, host.mStart);
    list = [];
    for (let k = host.mStart; k < host.mEnd; k++) {
      let url = host.url;
      if (o < overrideAt.length && overrideAt[o] === k) url = overrideUrl[o++];
      list.push({
        ms: times[k],
        url,
        archive: host.archive,
        archiveId: host.archiveId,
        changed: !changed || changed[k] === 1,
      });
    }
  } else {
    list = [host.firstMs, host.lastMs].map(ms => ({
      ms,
      url: host.url,
      archive: host.archive,
      archiveId: host.archiveId,
    }));
  }
  host.mementos = list;
  mementoCache.push(host);
  if (mementoCache.length > 6) mementoCache.shift().mementos = null;
  return list;
};

const mergeByHost = rows => {
  const byHost = new Map();
  for (const row of rows) {
    const group = byHost.get(row.host);
    if (!group) byHost.set(row.host, row);
    else if (Array.isArray(group)) group.push(row);
    else byHost.set(row.host, [group, row]);
  }
  const merged = [];
  for (const group of byHost.values()) {
    if (!Array.isArray(group)) {
      merged.push(group);
      continue;
    }
    const [first] = group;
    const host = {
      id: first.id,
      host: first.host,
      url: first.url,
      firstMs: first.firstMs,
      lastMs: first.lastMs,
      captures: 0,
      live: false,
      archive: first.archive,
      archiveId: first.archiveId,
      key: first.key,
      inkWeight: 0,
      row: null,
      scope: "",
      archives: [],
      parts: group,
      mStart: -1,
      mEnd: -1,
      mementos: null,
    };
    for (const row of group) {
      if (row.firstMs < host.firstMs) host.firstMs = row.firstMs;
      if (row.lastMs > host.lastMs) host.lastMs = row.lastMs;
      host.captures += row.captures;
      host.live ||= row.live;
      if (!host.archives.includes(row.archive)) host.archives.push(row.archive);
    }
    host.inkWeight = inkWeightFor(host.captures);
    merged.push(host);
  }
  return merged;
};

const buildOverviewData = () => {
  const daily = new Map();
  const shift = (day, delta) => daily.set(day, (daily.get(day) || 0) + delta);
  for (const host of mergedHosts) {
    shift(Math.floor(host.firstMs / DAY_MS), 1);
    shift(Math.floor(host.lastMs / DAY_MS) + 1, -1);
  }
  let count = 0;
  populationCurve = [...daily]
    .sort((a, b) => a[0] - b[0])
    .map(([day, delta]) => ({ t: day * DAY_MS, count: (count += delta) }));
  maxPopulation = populationCurve.reduce((max, p) => Math.max(max, p.count), 1);
};

const computeLabelReserve = () => {
  plotCtx.font = FONT_SM;
  const longest = maxOf(
    hosts.map(h => h.host.length),
    0
  );
  const candidates = new Set();
  for (const { host } of hosts) {
    if (host.length >= longest * .8) candidates.add(host);
    if (candidates.size >= 200) break;
  }
  let widest = 0;
  for (const name of candidates)
    widest = Math.max(widest, plotCtx.measureText(shownUrl(name)).width);
  labelReserve = widest + 35 + PLOT_EDGE_PAD;
};

const loadEntries = entries => {
  if (!entries.length) return;
  const single = entries.length === 1 && !entries[0].path.includes("/");
  const request = single
    ? { kind: "file", file: entries[0].file }
    : { kind: "folder", entries };
  if (single && !/\.parquet$/i.test(entries[0].file.name || "")) {
    alert(
      "That doesn't look like Pluto data — choose Pluto's results folder, or drop its summary.parquet."
    );
    return;
  }
  if (playingIntro) stopIntro();
  hideHover();
  document.body.classList.add("no-data");
  ingest(request, { upload: true })
    .catch(err => {
      console.error("Could not load upload:", err);
      setProgress(null);
      updateSearchPlaceholder();
      alert(err.message || "Could not load that data.");
    })
    .finally(() => {
      if (hosts.length) document.body.classList.remove("no-data");
    });
};

const entriesFromDrop = async items => {
  const entries = [];
  const readEntries = reader =>
    new Promise((resolve, reject) => reader.readEntries(resolve, reject));
  const walk = async entry => {
    if (entry.isFile) {
      const file = await new Promise((resolve, reject) =>
        entry.file(resolve, reject)
      );
      entries.push({ path: entry.fullPath.replace(/^\//, ""), file });
      return;
    }
    const reader = entry.createReader();
    for (
      let batch = await readEntries(reader);
      batch.length;
      batch = await readEntries(reader)
    ) {
      await Promise.all(batch.map(walk));
    }
  };
  await Promise.all(items.map(walk));
  return entries;
};

const isFileDrag = e => e.dataTransfer?.types.includes("Files");

const filesInput = $("files-input");
const importMenu = $("import-menu");
const closeImportMenu = () => {
  importMenu.hidden = true;
  uploadButton.setAttribute("aria-expanded", "false");
};
$("import-folder-button").addEventListener("click", () => {
  closeImportMenu();
  folderInput.click();
});
$("import-files-button").addEventListener("click", () => {
  closeImportMenu();
  filesInput.click();
});
$("import-pluto-link").addEventListener("click", closeImportMenu);

for (const input of [folderInput, filesInput]) {
  input.addEventListener("change", () => {
    const entries = [...input.files].map(file => ({
      path: file.webkitRelativePath || file.name,
      file,
    }));
    input.value = "";
    loadEntries(entries);
  });
}

window.addEventListener("dragenter", e => {
  if (!isFileDrag(e)) return;
  e.preventDefault();
  dropDepth++;
  dropHint.hidden = false;
});

window.addEventListener("dragover", e => {
  if (isFileDrag(e)) e.preventDefault();
});

window.addEventListener("dragleave", e => {
  if (isFileDrag(e) && --dropDepth <= 0) {
    dropDepth = 0;
    dropHint.hidden = true;
  }
});

window.addEventListener("drop", async e => {
  if (!isFileDrag(e)) return;
  e.preventDefault();
  dropDepth = 0;
  dropHint.hidden = true;
  const items = [...e.dataTransfer.items]
    .map(item => item.webkitGetAsEntry?.())
    .filter(Boolean);
  const files = [...e.dataTransfer.files].map(file => ({
    path: file.name,
    file,
  }));
  loadEntries(items.length ? await entriesFromDrop(items) : files);
});

let hostCounts = null;
let largeBase = null;
let isolatedHost = null;

const isolationNotice = document.createElement("div");
isolationNotice.className = "notice";
isolationNotice.id = "isolation-notice";
isolationNotice.hidden = true;
document.body.appendChild(isolationNotice);

const shownUrl = address =>
  String(address)
    .replace(/:(80|443)(?=[/?#]|$)/, "")
    .replace(/\/+$/, "");

const hostnameOf = host =>
  (host.url || host.host)
    .replace(/^[a-z][a-z0-9+.-]*:\/\//i, "")
    .split(/[/?#]/)[0]
    .replace(/^.*@/, "")
    .replace(/:\d+$/, "")
    .toLowerCase();

const expandCount = host =>
  hostCounts && !isolatedHost && host.scope !== "deep"
    ? hostCounts.get(hostnameOf(host)) || 0
    : 0;

const updateIsolationNotice = () => {
  isolationNotice.hidden = !isolatedHost;
  if (!isolatedHost) return;
  isolationNotice.innerHTML = `<span class="item-title">${esc(isolatedHost)} · ${hosts.length.toLocaleString()} URLs</span><button type="button" class="btn small"><span>All hosts</span>${icon("forward")}</button>`;
};

const showData = data => {
  pendingData = null;
  searchInput.value = "";
  popover.style.display = "none";
  setData(data);
  fitInitialScale();
  layout();
  requestAnimationFrame(() =>
    viewport.scrollTo({ left: 0, top: 0, behavior: "instant" })
  );
};

const isolateHost = host => {
  if (!largeBase) return;
  document.body.classList.add("waiting");
  Pluto.send({ op: "host", host });
};

const showIsolated = (host, data) => {
  isolatedHost = host;
  showData(data);
  updateIsolationNotice();
};

isolationNotice.addEventListener("click", e => {
  if (!e.target.closest("button") || !largeBase) return;
  isolatedHost = null;
  showData(largeBase);
  updateIsolationNotice();
});

/* ------------------- Filter and sort ------------------- */

const SORT_KEYS = {
  date: () => h => h.firstMs,
  life: () => h => h.firstMs - h.lastMs,
  captures: () => h => -h.captures,
};

const sortByKey = (items, key) => {
  const keys = new Float64Array(items.length);
  const order = new Uint32Array(items.length);
  for (let i = 0; i < items.length; i++) {
    keys[i] = key(items[i]);
    order[i] = i;
  }
  order.sort((a, b) => keys[a] - keys[b] || a - b);
  return Array.from(order, i => items[i]);
};

const inSelectedArchives = host => {
  return host.archives
    ? host.archives.some(a => selectedArchives.has(a))
    : selectedArchives.has(host.archive);
};

const sortedCache = new Map();

const nestedOrder = (list, parents) => {
  const byDate = sortByKey(list, host => host.firstMs);
  const keys = new Map();
  const byKey = new Map();
  for (const host of byDate) {
    const { hostname, path } = splitURL(host.host);
    const clean = path.replace(/[?#].*$/, "").replace(/\/+$/, "");
    keys.set(host, { hostname, clean });
    if (!byKey.has(hostname + clean)) byKey.set(hostname + clean, host);
  }

  const parentOf = host => {
    const { hostname, clean } = keys.get(host);
    const same = byKey.get(hostname + clean);
    if (same !== host) return same;
    for (let path = clean; path;) {
      path = path.slice(0, path.lastIndexOf("/"));
      const parent = byKey.get(hostname + path);
      if (parent) return parent;
    }
    const labels = hostname.split(".");
    for (let i = 1; i <= labels.length - 2; i++) {
      const parent = byKey.get(labels.slice(i).join("."));
      if (parent) return parent;
    }
    return null;
  };

  const children = new Map();
  const roots = [];
  for (const host of byDate) {
    const parent = parentOf(host);
    if (!parent) {
      roots.push(host);
      continue;
    }
    parents.set(host, parent);
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(host);
  }

  const order = [];
  const stack = roots.reverse();
  while (stack.length) {
    const host = stack.pop();
    order.push(host);
    const kids = children.get(host);
    if (kids) for (let i = kids.length - 1; i >= 0; i--) stack.push(kids[i]);
  }
  return order;
};

const orderBy = (mode, list, parents) =>
  mode === "nested"
    ? nestedOrder(list, parents)
    : sortByKey(list, SORT_KEYS[mode]());

const sortedSource = () => {
  const mode =
    sortSelect.value === "nested" || SORT_KEYS[sortSelect.value]
      ? sortSelect.value
      : "date";
  const separate = archivesSeparate && viewMode.startsWith("timeline-");
  const key = `${mode}|${separate}`;
  if (!sortedCache.has(key)) {
    const parents = new Map();
    let order;
    if (separate) {
      const groups = new Map(allArchives.map(name => [name, []]));
      for (const host of hosts) groups.get(host.archive)?.push(host);
      order = [...groups.values()].flatMap(group =>
        orderBy(mode, group, parents)
      );
    } else {
      order = orderBy(mode, mergedHosts, parents);
    }
    sortedCache.set(key, { order, parents });
  }
  const entry = sortedCache.get(key);
  return entry.order;
};

const computeVisible = () => {
  const query = searchInput.value.trim().toLowerCase();
  const allScopes = SCOPES.every(
    s => selectedScopes.has(s.id) || !scopeCounts.get(s.id)
  );
  const allArchivesOn = selectedArchives.size === allArchives.length;
  visible = sortedSource().filter(
    h =>
      (allScopes || selectedScopes.has(h.scope)) &&
      (allArchivesOn || inSelectedArchives(h)) &&
      (!query || h.key.includes(query))
  );
};

const refresh = () => {
  if (playingIntro) stopIntro();
  hideHover();
  selectionVersion++;
  computeVisible();
  if (fitCount && visible.length !== fitCount) {
    fitCount = visible.length;
    fitRow = fitRowHeight(fitCount);
    rowHeight = fitRow;
  }
  updateSearchPlaceholder();
  renderActiveView();
};

let searchTimer = null;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(refresh, mergedHosts.length > 50000 ? 200 : 0);
});

/* ------------------- View switcher ------------------- */

const ALT_VIEWS = {
  growth: { el: growthView, render: () => renderGrowth() },
  survival: { el: survivalView, render: () => renderSurvival() },
  archiveheat: { el: archiveHeatView, render: () => renderArchiveHeat() },
  spiral: { el: spiralView, render: () => renderSpiral() },
  core: { el: coreView, render: () => renderCore() },
  sky: { el: skyView, render: () => renderSky() },
  orbit: { el: orbitView, render: () => renderOrbit() },
  arcs: { el: arcsView, render: () => renderArcs() },
  river: { el: riverView, render: () => renderRiver() },
  dial: { el: dialView, render: () => renderDial() },
  quilt: { el: quiltView, render: () => renderQuilt() },
  cadence: { el: cadenceView, render: () => renderCadence() },
  relay: { el: relayView, render: () => renderRelay() },
  loom: { el: loomView, render: () => renderLoom() },
  family: { el: familyView, render: () => renderFamily() },
};

const renderActiveView = () => {
  (ALT_VIEWS[viewMode]?.render ?? layout)();
};

const setViewMode = mode => {
  viewMode = mode;
  viewMenu.hidden = true;
  const isTimeline = mode.startsWith("timeline-");
  for (const item of viewMenu.querySelectorAll(".menu-option")) {
    const radio = item.querySelector("input");
    radio.checked = isTimeline ? radio.value.startsWith("timeline-") : radio.value === mode;
    item.classList.toggle("on", radio.checked);
  }
  sortButton.disabled = !isTimeline;
  sortMenu.hidden = true;
  if (isTimeline) {
    const sort = mode.slice("timeline-".length);
    sortSelect.value = sort;
    for (const item of sortMenu.querySelectorAll(".menu-option")) {
      const radio = item.querySelector("input");
      radio.checked = radio.value === sort;
      item.classList.toggle("on", radio.checked);
    }
  }
  viewport.hidden = !isTimeline;
  const zoomable = ZOOMABLE.has(mode);
  const sliders = $("timeline-nav").querySelectorAll(".nav__slider");
  sliders[0].classList.toggle("is-off", !(isTimeline || zoomable));
  sliders[1].classList.toggle("is-off", !isTimeline);
  timeSlider.disabled = !(isTimeline || zoomable);
  rowSlider.disabled = !isTimeline;
  sliderKey = "";
  if (isTimeline) timeSlider.closest("label").dataset.tip = "Time scale · 0 to reset";
  if (zoomable) {
    chartZoom = 1;
    chartCentre = .5;
    radialPan.x = radialPan.y = 0;
    syncChartSliders();
  }
  for (const [key, view] of Object.entries(ALT_VIEWS))
    view.el.hidden = key !== mode;
  refresh();
};

viewMenu.addEventListener("change", e => {
  if (!e.target.matches("input[type=radio]")) return;
  setViewMode(e.target.value.startsWith("timeline-") ? `timeline-${sortSelect.value}` : e.target.value);
});

sortMenu.addEventListener("change", e => {
  if (e.target.matches("input[type=radio]")) setViewMode(`timeline-${e.target.value}`);
});

/* ------------------- Row layout ------------------- */

const buildRowPlan = () => {
  const rows = [];
  const grouped = archivesSeparate;
  visible.forEach((host, i) => {
    let row = host.row;
    if (!row) {
      row = { type: "host", host, h: 0, top: 0, bottom: 0, y: 0 };
      host.row = row;
    }
    row.h = rowHeight;
    rows.push(row);
    if (grouped && visible[i + 1]?.archive !== host.archive) {
      rows.push({ type: "band", label: archiveLabel(host.archive), h: BAND_H });
    }
  });
  return rows;
};

const rowsHeight = rows => {
  return rows.reduce((sum, row) => sum + row.h, 0);
};

const positionRows = (rows, height) => {
  let bottom = height;
  for (const row of rows) {
    row.bottom = bottom;
    row.top = bottom - row.h;
    row.y = bottom - row.h / 2;
    bottom = row.top;
  }
  return rows;
};

const firstRowIndexAtOrBelow = (rows, y) => {
  let lo = 0;
  let hi = rows.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (rows[mid].top <= y) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

const rowAt = y => {
  const row = currentRows[firstRowIndexAtOrBelow(currentRows, y)];
  return row && y < row.bottom && row.type === "host" ? row : null;
};

const plotView = { left: 0, right: 0 };

const captureBuf = {
  n: 0,
  x: new Float32Array(4096),
  k: new Int32Array(4096),
  seg: [],
  change: new Uint8Array(4096),
};

const pushCapture = (x, k, seg, change) => {
  let { n } = captureBuf;
  if (n === captureBuf.x.length) {
    const grow = Old => {
      const next = new Old.constructor(n * 2);
      next.set(Old);
      return next;
    };
    captureBuf.x = grow(captureBuf.x);
    captureBuf.k = grow(captureBuf.k);
    captureBuf.change = grow(captureBuf.change);
  }
  captureBuf.x[n] = x;
  captureBuf.k[n] = k;
  captureBuf.seg[n] = seg;
  captureBuf.change[n] = change ? 1 : 0;
  captureBuf.n = n + 1;
};

const lowerBoundIn = (arr, lo, hi, value) => {
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
};

const segmentsOf = host => {
  if (host.segs) return host.segs;
  const list = [];
  const walk = h => {
    if (h.parts) h.parts.forEach(walk);
    else list.push(h);
  };
  walk(host);
  host.segs = list;
  return list;
};

const chartSegments = host =>
  selectedArchives.size === allArchives.length
    ? segmentsOf(host)
    : segmentsOf(host).filter(seg => selectedArchives.has(seg.archive));

let selectionVersion = 0;

const selectedSpan = host => {
  if (selectedArchives.size === allArchives.length) return host;
  if (host.spanVersion !== selectionVersion) {
    let first = Infinity;
    let last = -Infinity;
    for (const seg of chartSegments(host)) {
      if (seg.firstMs < first) first = seg.firstMs;
      if (seg.lastMs > last) last = seg.lastMs;
    }
    host.span = first <= last ? { firstMs: first, lastMs: last } : host;
    host.spanVersion = selectionVersion;
  }
  return host.span;
};

const mementoAt = (seg, k) => {
  const { overrideAt, overrideUrl, changed } = mementoStore;
  const o = lowerBound(overrideAt, k);
  return {
    ms: mementoStore.times[k],
    url: overrideAt[o] === k ? overrideUrl[o] : seg.url,
    archive: seg.archive,
    archiveId: seg.archiveId,
    changed: !changed || changed[k] === 1,
  };
};

const captureNear = (row, x) => {
  if (!row || row.d0 === undefined) return null;
  let best = -1;
  let bestD = CAPTURE_HIT_RADIUS + 1;
  for (let i = row.d0; i < row.d1; i++) {
    const d = Math.abs(captureBuf.x[i] - x);
    if (d <= bestD) {
      bestD = d;
      best = i;
    }
  }
  if (best < 0) return null;
  const seg = captureBuf.seg[best];
  const change = captureBuf.change[best] === 1;
  if (seg === LIVE_SEG)
    return { x: captureBuf.x[best], y: row.y, live: true, change: true };
  const memento = seg.fallback
    ? seg.fallback[captureBuf.k[best]]
    : mementoAt(seg, captureBuf.k[best]);
  return { x: captureBuf.x[best], y: row.y, memento, change, k: captureBuf.k[best], seg };
};

const LIVE_SEG = { live: true };

/* ------------------- Scale ------------------- */

const dateToX = ms => PLOT_EDGE_PAD + ((ms - fullStart) / YEAR_MS) * pxPerYear;
const xToDate = x => fullStart + ((x - PLOT_EDGE_PAD) / pxPerYear) * YEAR_MS;
const reserveWidth = () => (rowHeight >= LABEL_MIN_ROW_H ? labelReserve : 0);
const surfaceWidth = () =>
  Math.max(viewport.clientWidth, dateToX(fullEnd) + reserveWidth());
const viewSize = () => [
  Math.max(1, viewport.clientWidth),
  Math.max(1, viewport.clientHeight - CHROME_H),
];

const maxRowHeight = count =>
  Math.max(ROW_MIN_H, Math.min(ROW_MAX_H, PLOT_MAX_H / Math.max(1, count)));

const fitRowHeight = count => {
  const available = Math.max(
    0,
    viewport.clientHeight - CHROME_H
  );
  return clamp(available / Math.max(1, count), ROW_MIN_H, maxRowHeight(count));
};

let rowBias = 1;
let fitPx = ZOOM_MIN_PX_YEAR;
let fitRow = 1;
let fitCount = 0;

const fitInitialScale = () => {
  const years = (fullEnd - fullStart) / YEAR_MS;
  rowHeight = fitRowHeight(visible.length);
  rowBias = 1;
  fitRow = rowHeight;
  fitCount = visible.length;
  fitPx = clamp(
    (viewport.clientWidth - PLOT_EDGE_PAD * 2 - reserveWidth()) / years,
    ZOOM_MIN_PX_YEAR,
    ZOOM_MAX_PX_YEAR
  );
  pxPerYear = fitPx;
};

/* ------------------- Axis ticks ------------------- */

const TICK_DAY = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const TICK_MONTH = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

const computeTicks = (rangeStart, rangeEnd) => {
  const viewStart = Math.max(fullStart, rangeStart);
  const viewEnd = Math.min(fullEnd, rangeEnd);
  const pxPerDay = pxPerYear / 365.25;
  const pxPerMonth = pxPerYear / 12;
  const ticks = [];

  if (pxPerDay >= TICK_SPACING_PX) {
    const step =
      [1, 2, 5, 10, 15].find(s => s * pxPerDay >= TICK_SPACING_PX) || 15;
    const stepMs = step * DAY_MS;
    const anchor = new Date(fullStart).setHours(0, 0, 0, 0);
    const skip = Math.max(0, Math.floor((viewStart - anchor) / stepMs) - 1);
    for (let t = anchor + skip * stepMs; t <= viewEnd; t += stepMs) {
      if (t < fullStart) continue;
      ticks.push({
        x: dateToX(t),
        label: TICK_DAY.format(t),
      });
    }
    return ticks;
  }

  if (pxPerMonth >= TICK_SPACING_PX) {
    const step = [1, 2, 3, 6].find(s => s * pxPerMonth >= TICK_SPACING_PX) || 6;
    const start = new Date(fullStart);
    const view = new Date(viewStart);
    const monthsIn =
      (view.getFullYear() - start.getFullYear()) * 12 +
      view.getMonth() -
      start.getMonth();
    const skip = Math.max(0, Math.floor(monthsIn / step) - 1);
    for (let m = start.getMonth() + skip * step; ; m += step) {
      const t = new Date(start.getFullYear(), m, 1).getTime();
      if (t > viewEnd) break;
      if (t < fullStart) continue;
      ticks.push({
        x: dateToX(t),
        label: TICK_MONTH.format(t),
      });
    }
    return ticks;
  }

  const step =
    [1, 2, 5, 10, 25, 50, 100].find(s => s * pxPerYear >= TICK_SPACING_PX) ||
    100;
  const lastYear = new Date(fullEnd).getFullYear();
  for (
    let y = Math.floor(new Date(fullStart).getFullYear() / step) * step;
    y <= lastYear;
    y += step
  ) {
    ticks.push({ x: dateToX(new Date(y, 0, 1).getTime()), label: String(y) });
  }
  return ticks;
};

const ticksInView = (scrollLeft, viewW) => {
  return computeTicks(
    xToDate(scrollLeft - DRAW_MARGIN),
    xToDate(scrollLeft + viewW + DRAW_MARGIN)
  );
};

/* ------------------- Timeline rendering ------------------- */

const sizeCanvases = () => {
  const [viewW, viewH] = viewSize();
  sizeCanvas(axisCanvas, viewW, AXIS_H - LINE);
  sizeCanvas(overviewCanvas, viewW, OVERVIEW_H);
  sizeCanvas(plotCanvas, viewW, viewH);
};

const layout = (draw = true) => {
  if (playingIntro) return introRedraw();
  if (pendingData) return replaceData(pendingData);
  const rows = buildRowPlan();
  const width = surfaceWidth();
  const height = Math.max(
    viewport.clientHeight - CHROME_H,
    rowsHeight(rows)
  );
  currentRows = positionRows(rows, height);
  plotFullHeight = height;
  rowsTotal = rowsHeight(rows);
  denseView = rowsAreDense(currentRows)
    ? { packed: packRows(currentRows), count: currentRows.length }
    : null;

  surface.style.width = `${width}px`;
  plotWrap.style.height = `${height}px`;

  sizeCanvases();
  if (draw) redraw();
  renderBandLabels();
};

const updateLive = () => {
  zoomT = clamp((pxPerYear / fitPx - 2) / 4, 0, 1);
  LIVE_RGB = GREY_RGB.map((c, i) => Math.round(c + (GREEN_RGB[i] - c) * zoomT));
};

const redraw = () => {
  updateLive();
  syncSliders();
  const [viewW, viewH] = viewSize();
  const { scrollLeft, scrollTop } = viewport;
  const width = surfaceWidth();
  const ticks = ticksInView(scrollLeft, viewW);
  drawAxis(ticks, viewW, scrollLeft, width);
  drawOverview(viewW);
  drawPlot(ticks, viewW, viewH, scrollLeft, scrollTop);
};

const drawAxis = (ticks, viewW, scrollLeft, width) => {
  const labelPad = SPACE[2];
  axisCtx.clearRect(0, 0, viewW, AXIS_H);
  axisCtx.save();
  axisCtx.translate(-scrollLeft, 0);
  axisCtx.font = FONT_SM;
  axisCtx.fillStyle = ink(INK_MUTED);
  axisCtx.strokeStyle = ink(INK_LINE);
  axisCtx.beginPath();
  for (const { x } of ticks) {
    axisCtx.moveTo(x + .5, SPACE[2]);
    axisCtx.lineTo(x + .5, 0);
  }
  axisCtx.stroke();
  const reading = axisMs === null ? null : chipLabel(axisMs);
  const rw = reading === null ? 0 : axisCtx.measureText(reading).width;
  const rx = reading === null ? 0 : dateToX(axisMs);
  let lastEnd = -Infinity;
  for (const { x, label } of ticks) {
    const textW = axisCtx.measureText(label).width;
    const lx = clamp(x - textW / 2, labelPad, width - textW - labelPad);
    if (lx < lastEnd + SPACE[3]) continue;
    lastEnd = lx + textW;
    if (reading !== null && lx < rx + rw / 2 + SPACE[4] && lx + textW > rx - rw / 2 - SPACE[4]) continue;
    axisCtx.fillText(label, lx, AXIS_TEXT_Y);
  }
  if (reading !== null) {
    axisCtx.fillStyle = ink(1);
    axisCtx.fillText(reading, clamp(rx - rw / 2, labelPad, width - rw - labelPad), AXIS_TEXT_Y);
  }
  axisCtx.restore();
};

let axisMs = null;
const setAxisCursor = ms => {
  if (ms === axisMs) return;
  axisMs = ms;
  const [viewW] = viewSize();
  drawAxis(ticksInView(viewport.scrollLeft, viewW), viewW, viewport.scrollLeft, surfaceWidth());
};

const overviewX = (ms, viewW) =>
  ((ms - fullStart) / Math.max(1, fullEnd - fullStart)) * viewW;
const overviewMs = (x, viewW) => fullStart + (x / viewW) * (fullEnd - fullStart);

const visibleRange = viewW => [
  clamp(xToDate(viewport.scrollLeft), fullStart, fullEnd),
  clamp(xToDate(viewport.scrollLeft + viewW), fullStart, fullEnd),
];

const eraAt = ms => TOP_ERAS.find(era => ms >= era.startMs && ms < era.endMs) ?? null;
let hoverEra = null;
let hoverSub = null;

const eraSpan = era => [Math.max(era.startMs, fullStart), Math.min(era.endMs, fullEnd)];

const countAt = ms => {
  let lo = 0;
  let hi = populationCurve.length - 1;
  if (hi < 0 || ms < populationCurve[0].t) return 0;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (populationCurve[mid].t <= ms) lo = mid;
    else hi = mid - 1;
  }
  return populationCurve[lo].count;
};

const yearsOf = era => {
  const [start, end] = eraSpan(era);
  const a = new Date(start).getFullYear();
  const b = new Date(end).getFullYear();
  return a === b ? `${a}` : `${a}–${String(b).slice(2)}`;
};

const drawOverview = viewW => {
  overviewCtx.clearRect(0, 0, viewW, OVERVIEW_H);
  if (!populationCurve.length) return;

  const baselineY = MINI_BOTTOM;
  const curveH = MINI_HEIGHT;
  const countToY = count => baselineY - (count / maxPopulation) * curveH;
  const fx = ms => overviewX(ms, viewW);

  const tracePath = () => {
    let y = countToY(0);
    overviewCtx.beginPath();
    overviewCtx.moveTo(fx(populationCurve[0].t), y);
    for (const point of populationCurve) {
      const x = fx(point.t);
      overviewCtx.lineTo(x, y);
      y = countToY(point.count);
      overviewCtx.lineTo(x, y);
    }
    overviewCtx.lineTo(viewW, y);
  };

  tracePath();
  overviewCtx.lineTo(viewW, baselineY);
  overviewCtx.lineTo(fx(populationCurve[0].t), baselineY);
  overviewCtx.closePath();
  overviewCtx.fillStyle = ink(INK_RAISED);
  overviewCtx.fill();
  tracePath();
  overviewCtx.strokeStyle = ink(.3);
  overviewCtx.lineWidth = 1;
  overviewCtx.stroke();

  overviewCtx.fillStyle = ink(INK_LINE);
  overviewCtx.fillRect(0, OVERVIEW_H - 1, viewW, 1);
  const [a, b] = visibleRange(viewW);
  const x0 = fx(a);
  const x1 = fx(b);
  const zoomed = x1 - x0 < viewW - 2;
  if (zoomed) {
    const gh = OVERVIEW_H - CHAPTER_H - 1;
    overviewCtx.fillStyle = `rgba(${BG},0.7)`;
    overviewCtx.fillRect(0, CHAPTER_H, x0, gh);
    overviewCtx.fillRect(x1, CHAPTER_H, viewW - x1, gh);
    overviewCtx.fillStyle = ink(INK_RAISED);
    overviewCtx.fillRect(x0, 0, Math.max(LINE, x1 - x0), OVERVIEW_H - LINE);
  }
  drawChapters(viewW, zoomed);
  if (!zoomed) return;
  overviewCtx.fillStyle = ink(1);
  for (const bx of [x0, Math.max(x0 + LINE, x1 - LINE)]) {
    const hit = labelBoxes.some(([l, r]) => bx + LINE > l && bx < r);
    if (hit) {
      overviewCtx.fillRect(bx, 0, LINE, LABEL_Y - CAP_H - 5);
      overviewCtx.fillRect(bx, LABEL_Y + 5, LINE, OVERVIEW_H - LINE - LABEL_Y - 5);
    } else overviewCtx.fillRect(bx, 0, LINE, OVERVIEW_H - LINE);
  }
};

const RAIL_Y = Math.round(OVERVIEW_H / 2);
const LABEL_Y = centreText(RAIL_Y - LINE / 2);

const labelBoxes = [];
const nameBoxes = [];
let miniBox = null;

const drawChapters = (viewW, zoomed) => {
  labelBoxes.length = 0;
  nameBoxes.length = 0;
  const ctx = overviewCtx;
  const centre = xToDate(viewport.scrollLeft + viewW / 2);
  const focus = hoverEra ?? (zoomed ? eraAt(centre) : null);
  ctx.font = FONT_SM;
  ctx.textBaseline = "alphabetic";
  ctx.lineJoin = "round";
  const write = (text, x) => {
    const w = ctx.measureText(text).width;
    nameBoxes.push([x - SPACE[1], x + w + SPACE[1]]);
    if (miniBox && x - SPACE[1] < miniBox[1] && x + w + SPACE[1] > miniBox[0]) return;
    ctx.fillText(text, x, LABEL_Y);
    labelBoxes.push([x - 3, x + ctx.measureText(text).width + 3]);
  };
  const spans = TOP_ERAS.map(era => {
    const [s0, s1] = eraSpan(era);
    return { era, sx: overviewX(s0, viewW), ex: overviewX(s1, viewW) };
  }).filter(({ sx, ex }) => ex > sx);

  const focusSubs = focus ? subErasOf(focus).filter(sub => sub.startMs < eraSpan(focus)[1]) : [];
  let cur = null;
  if (focusSubs.length)
    cur = hoverEra === focus ? hoverSub : focusSubs.find(sub => centre >= sub.startMs && centre < sub.endMs) ?? null;

  for (const { era, sx, ex } of spans) {
    const lit = era === focus;
    if (!zoomed && !lit) continue;
    const tw = ctx.measureText(era.label).width;
    if (ex - sx < tw + SPACE[2] + SPACE[4]) continue;
    ctx.fillStyle = ink(lit ? 1 : INK_MUTED);
    write(era.label, sx + SPACE[2]);
    if (!lit) continue;
    const tail = cur ? cur.label : hoverEra ? yearsOf(era) : "";
    const captureW = ctx.measureText("·").width;
    const nx = sx + SPACE[2] + tw + SPACE[2];
    const tx = nx + captureW + SPACE[2];
    if (tail && tx + ctx.measureText(tail).width < ex - SPACE[2]) {
      ctx.fillStyle = ink(1);
      write("·", nx);
      write(tail, tx);
    }
  }
  const bar = (a, b, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(a, RAIL_Y - h / 2, Math.max(LINE, b - a), h);
  };
  const line = (x, strong) => {
    ctx.fillStyle = ink(strong ? 1 : INK_LINE);
    ctx.fillRect(Math.round(x), 0, 1, OVERVIEW_H - 1);
  };
  spans.forEach(({ era, sx, ex }, i) => {
    const lit = era === focus;
    if (i && (zoomed || lit)) line(sx, lit || spans[i - 1].era === focus);
    if (!zoomed && lit && i < spans.length - 1) line(ex, true);
    if (!zoomed && !lit) return;
    if (lit && focusSubs.length) {
      const [fs, fe] = eraSpan(focus);
      for (const sub of focusSubs) {
        const a = overviewX(Math.max(sub.startMs, fs), viewW) + 2;
        const b = overviewX(Math.min(sub.endMs, fe), viewW) - 1;
        bar(a, Math.max(a + LINE, b), LINE, ink(sub === cur ? 1 : INK_LINE));
      }
    } else bar(sx + LINE, ex - LINE, LINE, ink(lit ? 1 : INK_LINE));
  });
};

const subErasOf = era => {
  const subs = ERAS.filter(e => e.zoom > 0 && e.startMs >= era.startMs && e.startMs < era.endMs).sort((a, b) => a.startMs - b.startMs);
  return subs.map((sub, i) => ({ ...sub, endMs: i + 1 < subs.length ? subs[i + 1].startMs : Math.min(era.endMs, fullEnd) }));
};

const drawPlot = (ticks, viewW, viewH, scrollLeft, scrollTop) => {
  plotCtx.clearRect(0, 0, viewW, viewH);
  plotCtx.save();
  plotCtx.translate(-scrollLeft, -scrollTop);

  plotCtx.strokeStyle = ink(.06);
  plotCtx.lineWidth = 1;
  plotCtx.beginPath();
  for (const { x } of ticks) {
    plotCtx.moveTo(x + .5, 0);
    plotCtx.lineTo(x + .5, plotFullHeight);
  }
  plotCtx.stroke();

  const top = scrollTop - DRAW_MARGIN;
  const bottom = scrollTop + viewH + DRAW_MARGIN;
  const width = surfaceWidth();
  captureBuf.n = 0;
  captureBuf.seg.length = 0;
  plotView.left = scrollLeft;
  plotView.right = scrollLeft + viewW;
  const first = firstRowIndexAtOrBelow(currentRows, bottom);
  plotCtx.font = FONT_SM;
  plotCtx.lineCap = "round";
  if (denseView) {
    drawDenseRows(denseView, scrollLeft, scrollTop, viewW, viewH, width);
  } else {
    for (let i = first; i < currentRows.length; i++) {
      const row = currentRows[i];
      if (row.bottom < top) break;
      if (row.type === "band") drawBandRow(row, width);
      else drawHostRow(row);
    }
  }
  plotCtx.restore();
};

let denseView = null;

const packRows = rows => {
  const n = rows.length;
  const packed = {
    rows,
    first: new Float64Array(n),
    last: new Float64Array(n),
    y: new Float64Array(n),
    weight: new Float32Array(n),
    flags: new Uint8Array(n),
  };
  for (let i = 0; i < n; i++) {
    const row = rows[i];
    packed.y[i] = row.y;
    if (row.type === "band") {
      packed.flags[i] = 2;
      continue;
    }
    const { host } = row;
    packed.first[i] = host.firstMs;
    packed.last[i] = host.lastMs;
    packed.weight[i] = host.inkWeight;
    packed.flags[i] = host.live ? 1 : 0;
  }
  return packed;
};

const rowsAreDense = rows => {
  const row = rows.find(r => r.type === "host");
  return !!row && row.h < DENSE_ROW_H;
};

const dense = {
  canvas: document.createElement("canvas"),
  ink: null,
  live: null,
  stack: null,
  image: null,
  pixels: null,
};

const inkWeightFor = captures => {
  const density = Math.min(1, .25 + Math.log10(captures + 1) / 2);
  return -Math.log(1 - density * .45);
};

const denseColour = (inkSum, liveSum) => {
  const ia = inkSum > 1e-6 ? .8 * (1 - Math.exp(-inkSum)) : 0;
  const la = liveSum > 1e-6 ? .55 * (1 - Math.exp(-liveSum)) : 0;
  const under = ia * (1 - la);
  const alpha = la + under;
  if (alpha <= 0) return 0;
  const mix = (l, i) => Math.round((l * la + i * under) / alpha);
  const r = mix(LIVE_RGB[0], GREY_RGB[0]);
  const g = mix(LIVE_RGB[1], GREY_RGB[1]);
  const b = mix(LIVE_RGB[2], GREY_RGB[2]);
  return ((Math.round(alpha * 255) << 24) | (b << 16) | (g << 8) | r) >>> 0;
};

const firstBelow = (ys, count, y) => {
  let lo = 0;
  let hi = count;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ys[mid] <= y) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

const drawDenseRows = (view, scrollLeft, scrollTop, viewW, viewH, width) => {
  const w = Math.ceil(viewW);
  const h = Math.ceil(viewH);
  const stride = w + 1;
  if (!dense.ink || dense.ink.length !== stride * h) {
    dense.ink = new Float32Array(stride * h);
    dense.live = new Float32Array(stride * h);
    dense.stack = new Uint32Array(h);
    dense.canvas.width = w;
    dense.canvas.height = h;
  } else {
    dense.ink.fill(0);
    dense.live.fill(0);
    dense.stack.fill(0);
  }
  const { ink: inkAcc, live: liveAcc, stack } = dense;
  const clipX = playingIntro && introClipX !== null ? introClipX : Infinity;
  const tailEndX = Math.min(dateToX(collectedMs), clipX) - scrollLeft;
  const liveWeight = -Math.log(1 - .4);
  const bandRows = [];

  const span = (acc, index, x0, x1, weight) => {
    const a = Math.max(0, Math.min(w, Math.floor(x0)));
    const b = Math.max(0, Math.min(w, Math.ceil(x1)));
    if (b <= a) return;
    acc[index + a] += weight;
    acc[index + b] -= weight;
  };

  const { packed, count } = view;
  const { first: firsts, last: lasts, y: ys, weight, flags } = packed;
  const toX = ms => PLOT_EDGE_PAD + ((ms - fullStart) / YEAR_MS) * pxPerYear;
  const firstIndex = view.uniform
    ? Math.max(0, Math.floor((view.bottom - scrollTop - h) / view.rowH) - 1)
    : firstBelow(ys, count, scrollTop + h);

  for (let i = firstIndex; i < count; i++) {
    const y = view.uniform ? view.bottom - (i + .5) * view.rowH : ys[i];
    if (y < scrollTop - 1) break;
    if (flags[i] === 2) {
      bandRows.push(packed.rows[i]);
      continue;
    }
    const py = Math.floor(y - scrollTop);
    if (py < 0 || py >= h) continue;
    const startX = toX(firsts[i]) - scrollLeft;
    const endX = Math.max(
      startX + 1.5,
      Math.min(toX(lasts[i]), clipX) - scrollLeft
    );
    const index = py * stride;
    stack[py]++;
    span(inkAcc, index, startX, endX, weight[i]);
    if (liveExtended && flags[i] === 1 && collectedMs > lasts[i])
      span(liveAcc, index, endX, tailEndX, liveWeight);
  }

  if (!dense.image || dense.image.width !== w || dense.image.height !== h) {
    dense.image = new ImageData(w, h);
    dense.pixels = new Uint32Array(dense.image.data.buffer);
  }
  const { image, pixels } = dense;
  pixels.fill(0);
  for (let y = 0; y < h; y++) {
    if (!stack[y]) continue;
    const scale = stack[y] > DENSE_MAX_STACK ? DENSE_MAX_STACK / stack[y] : 1;
    let inkSum = 0;
    let liveSum = 0;
    let colour = 0;
    const row = y * stride;
    const out = y * w;
    for (let x = 0; x < w; x++) {
      const dInk = inkAcc[row + x];
      const dLive = liveAcc[row + x];
      if (dInk !== 0 || dLive !== 0) {
        inkSum += dInk;
        liveSum += dLive;
        colour = denseColour(inkSum * scale, liveSum * scale);
      }
      if (colour) pixels[out + x] = colour;
    }
  }
  dense.canvas.getContext("2d").putImageData(image, 0, 0);
  plotCtx.imageSmoothingEnabled = false;
  plotCtx.drawImage(dense.canvas, scrollLeft, scrollTop, w, h);
  plotCtx.imageSmoothingEnabled = true;
  for (const row of bandRows) drawBandRow(row, width);
};

const drawBandRow = (row, width) => {
  plotCtx.strokeStyle = ink(.12);
  plotCtx.lineWidth = 1;
  plotCtx.beginPath();
  plotCtx.moveTo(0, Math.round(row.top) + .5);
  plotCtx.lineTo(width, Math.round(row.top) + .5);
  plotCtx.stroke();
};

const renderBandLabels = () => {
  bands.innerHTML = currentRows
    .filter(row => row.type === "band")
    .map(
      row => `<div class="timeline__band" style="top:${row.top}px;height:${row.h}px">
        <span>${esc(row.label)}</span>
      </div>`
    )
    .join("");
};

const CHEV_PATH = new Path2D("M12.5 5.75 8 10.25l-4.5-4.5");

const drawHostRow = row => {
  const { host, y, h: rowH } = row;
  const span = selectedSpan(host);
  const startX = dateToX(span.firstMs);
  const fullEndX = dateToX(span.lastMs);
  const endX = Math.max(
    startX + 1.5,
    playingIntro && introClipX !== null
      ? Math.min(fullEndX, introClipX)
      : fullEndX
  );

  const lineW = Math.min(LINE * 2, Math.max(LINE, rowH - LINE * 2));
  const r = lineW / 2;
  let tailX = endX;
  if (liveExtended && host.live && collectedMs > host.lastMs) {
    const fullTailX = dateToX(collectedMs);
    tailX = Math.max(
      endX,
      playingIntro && introClipX !== null
        ? Math.min(fullTailX, introClipX)
        : fullTailX
    );
  }
  const hasTail = tailX > endX;

  const focus = row === hoverRow ? 2 : 0;
  const sweeping = focus === 2 && hoverT > 0;
  const seenL = Math.max(startX - r, plotView.left);
  const seenR = Math.max(seenL + 1, Math.min(tailX + r, plotView.right));
  if (focus === 2) hoverSeen = [seenL, seenR];
  const wipeX = sweeping ? hoverWipe ?? seenL : -Infinity;
  const lineBody = () => {
    plotCtx.beginPath();
    plotCtx.roundRect(
      startX - r,
      y - r,
      (hasTail ? endX : endX + r) - (startX - r),
      lineW,
      hasTail ? [r, 0, 0, r] : r
    );
    plotCtx.fill();
  };
  plotCtx.fillStyle = tone([2, 4], focus, undefined, SHADE_RGB[2], 0);
  lineBody();
  if (sweeping) {
    plotCtx.save();
    plotCtx.beginPath();
    plotCtx.rect(startX - r, y - lineW, wipeX - startX + r, lineW * 2);
    plotCtx.clip();
    plotCtx.fillStyle = tone([2, 4], 2, undefined, SHADE_RGB[2], 1);
    lineBody();
    plotCtx.restore();
  }

  if (hasTail) {
    plotCtx.fillStyle = tone([2, 4], focus, LIVE_RGB, LIVE_RGB);
    plotCtx.beginPath();
    plotCtx.roundRect(endX, y - r, tailX + r - endX, lineW, [0, r, r, 0]);
    plotCtx.fill();
  }

  row.d0 = row.d1 = captureBuf.n;
  if (!playingIntro && pxPerYear >= CAPTURE_ZOOM_MIN_PX_YEAR && rowH >= CAPTURE_MIN_ROW_H) {
    const everyArchive = selectedArchives.size === allArchives.length;
    const viewLeft = plotView.left - CAPTURE_MIN_GAP;
    const tL = xToDate(viewLeft);
    const tR = xToDate(plotView.right + CAPTURE_MIN_GAP);
    const { times, changed } = mementoStore ?? {};
    for (const seg of segmentsOf(host)) {
      if (!everyArchive && !selectedArchives.has(seg.archive)) continue;
      if (seg.firstMs > tR || seg.lastMs < tL) continue;
      if (seg.mStart >= 0 && mementoStore) {
        const hi = seg.mEnd;
        let k = lowerBoundIn(times, seg.mStart, hi, tL);
        while (k < hi && times[k] <= tR) {
          const x = dateToX(times[k]);
          const next = Math.min(hi, lowerBoundIn(times, k + 1, hi, xToDate(x + CAPTURE_MIN_GAP)));
          let pick = k;
          if (changed && changed[k] !== 1)
            for (let q = k + 1; q < next; q++)
              if (changed[q] === 1) {
                pick = q;
                break;
              }
          pushCapture(dateToX(times[pick]), pick, seg, !changed || changed[pick] === 1);
          k = next;
        }
      } else {
        if (!seg.fallback) seg.fallback = mementosOf(seg);
        let lastX = -Infinity;
        seg.fallback.forEach((m, i) => {
          const x = dateToX(m.ms);
          if (x < viewLeft || x > plotView.right + CAPTURE_MIN_GAP || x - lastX < CAPTURE_MIN_GAP) return;
          lastX = x;
          pushCapture(x, i, seg, m.changed !== false);
        });
      }
    }
    if (hasTail) pushCapture(tailX, 0, LIVE_SEG, true);
    row.d1 = captureBuf.n;
    const captureSize = clamp(rowH * .3, 1.5, CAPTURE_SIZE);
    const fillSquares = (changed, kind) => {
      for (const swept of sweeping ? [false, true] : [false]) {
        plotCtx.beginPath();
        for (let i = row.d0; i < row.d1; i++) {
          const x = captureBuf.x[i];
          if (Boolean(captureBuf.change[i]) === changed && (x <= wipeX) === swept) squarePath(plotCtx, x, y, captureSize);
        }
        plotCtx.fillStyle = tone(kind, focus, undefined, SHADE_RGB[2], focus === 2 ? +swept : undefined);
        plotCtx.fill();
      }
    };
    fillSquares(false, [2, 3]);
    fillSquares(true, [2, 4]);
  }

  row.expand = null;
  if (rowH < LABEL_MIN_ROW_H) return;
  const labelX = tailX + 15;
  if (host.live) {
    plotCtx.beginPath();
    squarePath(plotCtx, hasTail ? tailX : endX, y, clamp(rowH * .3, 1.5, CAPTURE_SIZE));
    plotCtx.fillStyle = `rgb(${GREEN})`;
    plotCtx.fill();
  }
  plotCtx.fillStyle = tone([3, 4], focus, undefined, SHADE_RGB[3], focus === 2 && hoverStopNext < Infinity ? 0 : undefined);
  const shown = shownUrl(host.host);
  plotCtx.fillText(shown, labelX, y + 4);
  const afterX = labelX + plotCtx.measureText(shown).width + 10;

  const more = expandCount(host);
  if (more > 1) {
    const text = `${more.toLocaleString()} URLs`;
    const w = plotCtx.measureText(text).width + 14 + 14;
    const x = Math.max(
      viewport.scrollLeft + 8,
      Math.min(afterX - 2, viewport.scrollLeft + viewport.clientWidth - w - 8)
    );
    plotCtx.fillStyle = `rgb(${BG})`;
    plotCtx.strokeStyle = ink(.6);
    plotCtx.lineWidth = 1;
    plotCtx.beginPath();
    plotCtx.roundRect(x, y - 8, w, 16, 3);
    plotCtx.fill();
    plotCtx.stroke();
    plotCtx.fillStyle = ink(.95);
    plotCtx.fillText(text, x + 7, y + 4);
    plotCtx.save();
    plotCtx.translate(x + w - 7 - 14, y - 7);
    plotCtx.scale(14 / 16, 14 / 16);
    plotCtx.strokeStyle = ink(.95);
    plotCtx.lineWidth = 1.25;
    plotCtx.lineCap = "round";
    plotCtx.lineJoin = "round";
    plotCtx.stroke(CHEV_PATH);
    plotCtx.restore();
    row.expand = { x0: x, x1: x + w, host: hostnameOf(host) };
  }
};

/* ------------------- Intro animation ------------------- */

const stopIntro = () => {
  introId++;
  playingIntro = false;
  introClipX = null;
  introRedraw = null;
  pendingIntro = null;
};

const playIntro = () => {
  const id = ++introId;
  const sweep = sortByKey(mergedHosts, host => host.firstMs).map(host => ({
    type: "host",
    host,
    h: 0,
  }));
  let progress = 0;
  let start = 0;

  const revealedCount = ms => {
    let lo = 0;
    let hi = sweep.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sweep[mid].host.firstMs <= ms) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  let sweepPacked = null;

  const placeRows = () => {
    const introTime = fullStart + (fullEnd - fullStart) * progress;
    const count = revealedCount(introTime);
    const rowH = fitRowHeight(count);
    introClipX = dateToX(introTime);
    plotFullHeight = Math.max(
      viewport.clientHeight - CHROME_H,
      count * rowH
    );
    plotWrap.style.height = `${plotFullHeight}px`;
    if (rowH < DENSE_ROW_H) {
      sweepPacked ||= packRows(sweep);
      currentRows = [];
      denseView = {
        packed: sweepPacked,
        count,
        uniform: true,
        rowH,
        bottom: plotFullHeight,
      };
      return;
    }
    const rows = sweep.slice(0, count);
    for (const row of rows) row.h = rowH;
    currentRows = positionRows(rows, plotFullHeight);
    denseView = null;
  };

  const frame = now => {
    if (id !== introId) return;
    progress = Math.min(1, (now - start) / INTRO_DURATION_MS);
    placeRows();
    const [w, h] = viewSize();
    drawPlot(
      ticksInView(viewport.scrollLeft, w),
      w,
      h,
      viewport.scrollLeft,
      viewport.scrollTop
    );
    if (progress < 1) return requestAnimationFrame(frame);
    stopIntro();
    layout();
  };

  playingIntro = true;
  bands.innerHTML = "";
  introRedraw = () => {
    surface.style.width = `${surfaceWidth()}px`;
    sizeCanvases();
    placeRows();
    redraw();
  };
  introRedraw();

  const begin = () => {
    start = performance.now();
    requestAnimationFrame(frame);
  };
  begin();
};

/* ------------------- Zoom ------------------- */

let settleTimer = 0;
const frameTarget = () => {
  const t0 = xToDate(viewport.scrollLeft);
  const t1 = xToDate(viewport.scrollLeft + viewport.clientWidth);
  const top = viewport.scrollTop;
  const bottom = top + viewport.clientHeight - CHROME_H;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const row of currentRows) {
    const { host } = row;
    if (!host || host.firstMs > t1 || host.lastMs < t0) continue;
    if (row.y >= top && row.y <= bottom) return null;
    minY = Math.min(minY, row.y);
    maxY = Math.max(maxY, row.y);
  }
  if (minY === Infinity) return null;
  const target = bottom < minY ? minY - 40 : maxY - (bottom - top) + 40;
  return Math.max(0, target);
};

const frameData = () => {
  if (dragging || overviewDrag || playingIntro) return;
  const target = frameTarget();
  if (target !== null) viewport.scrollTo({ top: target, behavior: "smooth" });
};

const stopMotion = () => {
  if (view.raf) {
    cancelAnimationFrame(view.raf);
    view.raf = 0;
  }
  view.target = pxPerYear;
  clearTimeout(settleTimer);
  viewport.scrollTop = viewport.scrollTop;
  viewport.scrollLeft = viewport.scrollLeft;
};

let followRaf = 0;
const followRows = () => {
  followRaf = 0;
  if (!overviewDrag) return;
  const target = frameTarget();
  if (target !== null) {
    const diff = target - viewport.scrollTop;
    viewport.scrollTop += Math.abs(diff) < 1 ? diff : diff * .16;
  }
  followRaf = requestAnimationFrame(followRows);
};

const settle = () => {
  redraw();
  frameData();
};

const bumpMotion = () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 130);
};

const stackFrac = y => (plotFullHeight - y) / Math.max(1, rowsTotal);

const view = { raf: 0, target: 0, tau: 110, ease: .2, anchorMs: 0, offsetX: 0, fracY: 0, offsetY: 0, rowFloor: 0, rowFixed: null };

const applyView = () => {
  const ratio = pxPerYear / fitPx;
  const cap = maxRowHeight(visible.length);
  const natural = Math.max(
    Math.min(fitRow * ratio ** 1.9, cap),
    view.rowFloor * Math.min(1, (ratio - 1) / 2)
  );
  const rowTarget = view.rowFixed ?? clamp(natural * rowBias, ROW_MIN_H, Math.max(cap, ROW_CEIL));
  if (!Number.isFinite(rowHeight)) rowHeight = fitRow;
  rowHeight += (rowTarget - rowHeight) * Math.min(1, view.ease * 1.4);
  if (Math.abs(rowTarget - rowHeight) < .01) rowHeight = rowTarget;
  if (playingIntro) return layout();
  bumpMotion();
  layout(false);
  viewport.scrollLeft = dateToX(view.anchorMs) - view.offsetX;
  viewport.scrollTop =
    view.fracY === null ? 0 : plotFullHeight - view.fracY * rowsTotal - view.offsetY;
  redraw();
};

let lastStep = 0;

const stepView = (now = performance.now()) => {
  const dt = clamp(now - lastStep, 1, 64);
  lastStep = now;
  const ease = 1 - Math.exp(-dt / view.tau);
  const diff = view.target - pxPerYear;
  pxPerYear =
    Math.abs(diff) < view.target * .001 ? view.target : pxPerYear + diff * ease;
  view.ease = ease;
  applyView();
  view.raf =
    pxPerYear !== view.target ? requestAnimationFrame(stepView) : 0;
  if (!view.raf) {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 60);
  }
};

const startView = () => {
  hideHover();
  if (!view.raf) {
    lastStep = performance.now();
    view.raf = requestAnimationFrame(stepView);
  }
};

const anchorAt = (clientX, clientY) => {
  const rect = viewport.getBoundingClientRect();
  view.offsetX = clientX - rect.left;
  view.anchorMs = xToDate(view.offsetX + viewport.scrollLeft);
  view.offsetY = clamp(clientY - rect.top - OVERVIEW_H, 0, viewport.clientHeight - CHROME_H);
  view.fracY = stackFrac(view.offsetY + viewport.scrollTop);
};

const zoomTime = (factor, clientX, clientY) => {
  if (chartZoomable()) return setChartZoom(chartZoom * factor);
  const rect = viewport.getBoundingClientRect();
  if (!view.raf) view.target = pxPerYear;
  view.target = clamp(view.target * factor, fitPx, ZOOM_MAX_PX_YEAR);
  view.tau = 110;
  view.rowFloor = 0;
  view.rowFixed = null;
  anchorAt(clientX, clientY ?? rect.top + rect.height / 2);
  startView();
};

const ZOOMED_OUT = 1.5;
const CLICK_ZOOM = 3.2;

const zoomToHost = row => {
  const { host } = row;
  const tail = liveExtended && host.live ? collectedMs : host.lastMs;
  const years = Math.max(tail - host.firstMs, 30 * DAY_MS) / YEAR_MS;
  view.target = clamp((viewport.clientWidth * .7) / years, fitPx, ZOOM_MAX_PX_YEAR);
  view.tau = 190;
  view.rowFloor = 28;
  view.rowFixed = null;
  view.anchorMs = (host.firstMs + tail) / 2;
  view.offsetX = viewport.clientWidth / 2;
  view.fracY = stackFrac(row.y);
  view.offsetY = Math.max(0, (viewport.clientHeight - CHROME_H) / 2);
  startView();
};

const panBy = (dx, dy) =>
  chartZoomable()
    ? RADIAL.has(viewMode)
      ? panRadial(-dx, -dy)
      : panChart(viewMode in VERTICAL ? (VERTICAL[viewMode] * dy) / chartPlot.height : dx / chartPlot.width)
    : viewport.scrollBy({ left: dx, top: dy, behavior: "smooth" });

const fitView = () => {
  if (chartZoomable()) return resetChart();
  rowBias = 1;
  view.target = fitPx;
  view.tau = 170;
  view.rowFloor = 0;
  view.rowFixed = null;
  view.anchorMs = xToDate(viewport.scrollLeft + viewport.clientWidth / 2);
  view.offsetX = viewport.clientWidth / 2;
  view.fracY = null;
  view.offsetY = 0;
  startView();
};
/* ------------------- Overview navigator ------------------- */

const overviewEl = $("timeline-overview");
let overviewDrag = null;
const EDGE_GRAB = 7;

const rangeTo = (a, b) => {
  const viewW = viewport.clientWidth;
  const span = clamp(b - a, 30 * DAY_MS, fullEnd - fullStart);
  view.target = clamp(
    (viewW - PLOT_EDGE_PAD * 2 - reserveWidth()) / (span / YEAR_MS),
    fitPx,
    ZOOM_MAX_PX_YEAR
  );
  pxPerYear = view.target;
  view.anchorMs = a;
  view.offsetX = 0;
  view.offsetY = (viewport.clientHeight - CHROME_H) / 2;
  view.fracY = stackFrac(view.offsetY + viewport.scrollTop);
  view.rowFixed = null;
  view.rowFloor = 0;
  view.ease = 1;
  hideHover();
  applyView();
};

const overviewHit = e => {
  const rect = overviewCanvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const viewW = viewport.clientWidth;
  const [a, b] = visibleRange(viewW);
  const x0 = overviewX(a, viewW);
  const x1 = overviewX(b, viewW);
  const mode =
    Math.abs(x - x0) <= EDGE_GRAB ? "left"
    : Math.abs(x - x1) <= EDGE_GRAB ? "right"
    : x > x0 && x < x1 ? "move"
    : "jump";
  return { x, viewW, a, b, mode };
};

overviewEl.addEventListener("click", e => e.stopPropagation());

const inCurve = e => e.clientY - overviewCanvas.getBoundingClientRect().top >= CHAPTER_H;
const chapterAt = e => {
  const rect = overviewCanvas.getBoundingClientRect();
  if (e.clientY - rect.top >= CHAPTER_H) return null;
  return eraAt(overviewMs(clamp(e.clientX - rect.left, 0, rect.width), rect.width));
};
const subAt = (e, era) => {
  const rect = overviewCanvas.getBoundingClientRect();
  if (!era || e.clientY - rect.top >= CHAPTER_H) return null;
  const ms = overviewMs(clamp(e.clientX - rect.left, 0, rect.width), rect.width);
  return subErasOf(era).find(sub => ms >= sub.startMs && ms < sub.endMs) ?? null;
};
const setHoverEra = (era, sub = null) => {
  if (era === hoverEra && sub === hoverSub) return;
  hoverEra = era;
  hoverSub = sub;
  drawOverview(viewport.clientWidth);
};

overviewEl.addEventListener("mouseleave", () => {
  setHoverEra(null);
  if (!overviewDrag) hideHover();
});

overviewEl.addEventListener("mousemove", e => {
  if (overviewDrag) return;
  if (!inCurve(e)) {
    const { mode } = overviewHit(e);
    const edge = mode === "left" || mode === "right";
    const era = edge ? null : chapterAt(e);
    setHoverEra(era, subAt(e, era));
    overviewEl.style.cursor = edge ? "ew-resize" : era ? "pointer" : "";
    return hideHover();
  }
  setHoverEra(null);
  const rect = overviewCanvas.getBoundingClientRect();
  const ms = overviewMs(clamp(e.clientX - rect.left, 0, rect.width), rect.width);
  const x = viewport.getBoundingClientRect().left + dateToX(ms) - viewport.scrollLeft;
  const vr = viewport.getBoundingClientRect();
  if (x >= vr.left && x <= vr.right) moveGuide(x);
  else {
    timeGuide.hidden = true;
    setAxisCursor(null);
  }
  setMini(ms);
  const { mode } = overviewHit(e);
  overviewEl.style.cursor =
    mode === "left" || mode === "right" ? "ew-resize" : mode === "move" ? "grab" : "pointer";
});

overviewEl.addEventListener("mousedown", e => {
  e.stopPropagation();
  e.preventDefault();
  const edgeHit = overviewHit(e).mode;
  if (!inCurve(e) && edgeHit !== "left" && edgeHit !== "right") {
    const era = chapterAt(e);
    const onRail = e.clientY - overviewCanvas.getBoundingClientRect().top >= RAIL_Y - 4;
    const target = (onRail && subAt(e, era)) || era;
    if (target) {
      stopMotion();
      rangeTo(Math.max(target.startMs, fullStart), Math.min(target.endMs, fullEnd));
    }
    return;
  }
  const hit = overviewHit(e);
  stopMotion();
  if (hit.mode === "jump") {
    const half = (hit.b - hit.a) / 2;
    const centre = overviewMs(hit.x, hit.viewW);
    const a = clamp(centre - half, fullStart, fullEnd - 2 * half);
    viewport.scrollLeft = dateToX(a);
    hit.a = a;
    hit.b = a + 2 * half;
    hit.mode = "move";
  }
  overviewDrag = { ...hit, grab: overviewMs(hit.x, hit.viewW) - hit.a };
  overviewEl.style.cursor = hit.mode === "move" ? "grabbing" : "ew-resize";
  if (!followRaf) followRaf = requestAnimationFrame(followRows);
});

window.addEventListener("mousemove", e => {
  if (!overviewDrag) return;
  const rect = overviewCanvas.getBoundingClientRect();
  const ms = overviewMs(clamp(e.clientX - rect.left, 0, overviewDrag.viewW), overviewDrag.viewW);
  const { a, b, mode, grab } = overviewDrag;
  if (mode === "move") {
    const a2 = clamp(ms - grab, fullStart, fullEnd - (b - a));
    viewport.scrollLeft = dateToX(a2);
  } else if (mode === "left") rangeTo(Math.min(ms, b - 30 * DAY_MS), b);
  else rangeTo(a, Math.max(ms, a + 30 * DAY_MS));
});

window.addEventListener("mouseup", () => {
  if (!overviewDrag) return;
  overviewDrag = null;
  overviewEl.style.cursor = "";
});

/* ------------------- Sliders ------------------- */

const timeSlider = $("time-slider");
const rowSlider = $("row-slider");
let sliding = false;
const ROW_BIAS_MAX = 8;
const ROW_CEIL = 96;

const fmtSpan = years => {
  if (years >= 10) return `${Math.round(years)} yr`;
  if (years >= 1) return `${years.toFixed(1)} yr`;
  const days = years * 365.25;
  if (days >= 60) return `${Math.round(days / 30.4)} mo`;
  if (days >= 2) return `${Math.round(days)} d`;
  return `${Math.max(1, Math.round(days * 24))} h`;
};

const drawRuler = (slider, frac) => {
  const canvas = slider.parentElement.querySelector(".nav__ticks");
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const idle = document.body.classList.contains("loading");
  const hx = 1 + frac * (w - 2);
  const step = 5;
  for (let x = 1, i = 0; x < w; x += step, i++) {
    const major = i % 5 === 0;
    const swell = idle ? 0 : Math.exp(-(((x - hx) / 26) ** 2));
    const len = (major ? 9 : 5) + swell * (major ? 9 : 11);
    ctx.fillStyle = !idle && x <= hx ? ink(.85) : ink(major ? .3 : .18);
    ctx.fillRect(Math.round(x), (h - len) / 2, 1, len);
  }
  if (idle) return;
  ctx.fillStyle = ink(1);
  ctx.fillRect(Math.round(hx) - 1, 4, 2, h - 8);
};

let sliderKey = "";

const syncSliders = () => {
  let timeFrac = Math.log(pxPerYear / fitPx) / Math.log(ZOOM_MAX_PX_YEAR / fitPx);
  let rowFrac = (Math.log(rowBias) / Math.log(ROW_BIAS_MAX) + 1) / 2;
  if (sliding) {
    timeFrac = timeSlider.value / 1000;
    rowFrac = (rowSlider.value / 1000 + 1) / 2;
  }
  const key = `${timeFrac.toFixed(4)}|${rowFrac.toFixed(4)}|${viewport.clientWidth}|${timeSlider.clientWidth}`;
  if (key === sliderKey) return;
  sliderKey = key;
  if (!sliding) {
    timeSlider.value = String(Math.round(timeFrac * 1000));
    rowSlider.value = String(Math.round((rowFrac * 2 - 1) * 1000));
  }
  drawRuler(timeSlider, clamp(timeFrac, 0, 1));
  drawRuler(rowSlider, clamp(rowFrac, 0, 1));
  $("time-value").textContent = fmtSpan(viewport.clientWidth / pxPerYear);
  $("row-value").textContent = `×${rowBias.toFixed(1)}`;
};

loadingHook = () => {
  sliderKey = "";
  syncSliders();
};

const centreAnchor = () => {
  const rect = viewport.getBoundingClientRect();
  anchorAt(rect.left + rect.width / 2, rect.top + OVERVIEW_H + (rect.height - CHROME_H) / 2);
};

timeSlider.addEventListener("input", () => {
  if (chartZoomable()) return setChartZoom(Math.exp((timeSlider.value / 1000) * Math.log(CHART_ZOOM_MAX)));
  sliding = true;
  view.target = clamp(fitPx * Math.exp((timeSlider.value / 1000) * Math.log(ZOOM_MAX_PX_YEAR / fitPx)), fitPx, ZOOM_MAX_PX_YEAR);
  view.tau = 60;
  view.rowFixed = null;
  centreAnchor();
  startView();
});

rowSlider.addEventListener("input", () => {
  sliding = true;
  rowBias = ROW_BIAS_MAX ** (rowSlider.value / 1000);
  view.rowFixed = null;
  centreAnchor();
  hideHover();
  view.ease = 1;
  applyView();
});

for (const slider of [timeSlider, rowSlider])
  slider.addEventListener("change", () => {
    if (chartZoomable()) return;
    sliding = false;
    syncSliders();
  });

/* ------------------- Pointer input ------------------- */

const plotPoint = e => {
  const rect = plotCanvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left + viewport.scrollLeft,
    y: e.clientY - rect.top + viewport.scrollTop,
  };
};

const timeGuide = $("time-guide");

const miniCursor = document.createElement("div");
miniCursor.className = "mini-cursor";
miniCursor.hidden = true;
miniCursor.innerHTML = "<b></b><span></span>";
document.body.appendChild(miniCursor);

let miniX = 0;

const setMini = ms => {
  if (!populationCurve.length || ms < fullStart || ms > fullEnd) {
    miniCursor.hidden = true;
    if (miniBox) {
      miniBox = null;
      redrawOverview();
    }
    return;
  }
  const rect = overviewCanvas.getBoundingClientRect();
  const x = Math.round(rect.left + overviewX(ms, rect.width));
  miniX = x;
  const count = countAt(ms);
  const y = rect.top + MINI_BOTTOM - (count / maxPopulation) * MINI_HEIGHT;
  miniCursor.hidden = false;
  miniCursor.style.left = `${x}px`;
  miniCursor.style.top = `${rect.top}px`;
  miniCursor.style.setProperty("--cursor-y", `${y - rect.top}px`);
  const label = miniCursor.querySelector("span");
  label.textContent = `${count.toLocaleString()} URLs`;
  const w = label.offsetWidth;
  const lx = clamp(x - w / 2, rect.left + SPACE[2], rect.right - w - SPACE[2]);
  label.style.transform = `translateX(${lx - x}px)`;
  const box = [lx - rect.left - SPACE[3], lx - rect.left + w + SPACE[3]];
  if (!miniBox || box[0] !== miniBox[0] || box[1] !== miniBox[1]) {
    const hitsNow = nameBoxes.some(([l, r]) => box[1] > l && box[0] < r);
    const hitBefore = miniBox !== null && nameBoxes.some(([l, r]) => miniBox[1] > l && miniBox[0] < r);
    miniBox = box;
    if (hitsNow || hitBefore || miniHidden) redrawOverview();
    miniHidden = hitsNow;
  }
};
let miniHidden = false;
const redrawOverview = () => drawOverview(viewSize()[0]);

const HOVER_SETTLE_MS = 220;
const HOVER_FADE_MS = 600;
const HOVER_WIPE_MS = 110;
const MORPH_MS = 640;
let hoverRow = null;

let hoverPending = null;
let hoverTimer = 0;
let hoverT = 0;
let hoverGoal = 0;
let hoverStopNext = Infinity;
let hoverWipe = null;
let hoverSeen = [0, 1];
let hoverTween = 0;

const tone = ([rest, lit], focus, litRgb, restRgb, mix = hoverT) => {
  const deeper = SHADE_RGB[Math.min(4, rest + 1)];
  const from = restRgb ?? SHADE_RGB[rest].map((v, i) => Math.round(v + (deeper[i] - v) * zoomT));
  const to = focus === 2 ? litRgb ?? SHADE_RGB[lit] : from;
  return `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * mix)).join(",")})`;
};

const tweenHover = last => {
  const now = performance.now();
  const dt = last ? now - last : 0;
  hoverT = clamp(hoverT + (hoverGoal ? dt : -dt) / HOVER_FADE_MS, 0, 1);
  const [seenL, seenR] = hoverSeen;
  const goal = hoverGoal ? clamp(hoverStopNext + 1, seenL, seenR) : seenL;
  hoverWipe = (hoverWipe ?? seenL) + (goal - (hoverWipe ?? seenL)) * (1 - Math.exp(-dt / HOVER_WIPE_MS));
  const settled = hoverT === hoverGoal && Math.abs(goal - hoverWipe) < .5;
  if (hoverT === 0 && !hoverGoal) hoverRow = null;
  redraw();
  hoverTween = settled ? 0 : requestAnimationFrame(() => tweenHover(now));
};

const startTween = () => {
  if (!hoverTween) hoverTween = requestAnimationFrame(() => tweenHover(performance.now()));
};

const applyHoverRow = next => {
  clearTimeout(hoverTimer);
  hoverPending = next;
  if (next === null) {
    hoverGoal = 0;
    if (hoverRow) startTween();
    return;
  }
  hoverRow = next;
  hoverWipe = null;
  hoverGoal = 1;
  startTween();
};

const setHoverRow = (row, immediate = false) => {
  const next = row?.type === "host" ? row : null;
  if (immediate) return applyHoverRow(next);
  if (next === hoverPending) return;
  if (hoverRow && next !== hoverRow) applyHoverRow(null);
  clearTimeout(hoverTimer);
  hoverPending = next;
  hoverTimer = setTimeout(() => applyHoverRow(next), HOVER_SETTLE_MS);
};

const hideHover = () => {
  setHoverRow(null, true);
  miniCursor.hidden = true;
  if (miniBox) {
    miniBox = null;
    redrawOverview();
  }
  popover.style.display = "none";
  cardHost = null;
  cardSettleOn = false;
  clearTimeout(cardSettle);
  captureHighlight.style.display = "none";
  timeGuide.hidden = true;
  setAxisCursor(null);
};

const chipLabel = ms => {
  const d = new Date(ms);
  if (pxPerYear >= 2500)
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  if (pxPerYear >= 120)
    return d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  return String(d.getFullYear());
};

const moveGuide = clientX => {
  const rect = viewport.getBoundingClientRect();
  const ms = xToDate(clientX - rect.left + viewport.scrollLeft);
  if (ms < fullStart || ms > fullEnd) {
    timeGuide.hidden = true;
    setAxisCursor(null);
    return;
  }
  timeGuide.hidden = false;
  setMini(ms);
  const [va, vb] = visibleRange(rect.width);
  const whole = overviewX(vb, rect.width) - overviewX(va, rect.width) >= rect.width - 2;
  timeGuide.style.left = `${whole ? miniX : Math.round(clientX)}px`;
  const guideTop = whole ? SPACE[5] : 0;
  timeGuide.style.top = `${rect.top + guideTop}px`;
  timeGuide.style.height = `${rect.height - AXIS_H + LINE + SPACE[2] - guideTop}px`;
  setAxisCursor(ms);
};

viewport.addEventListener(
  "scroll",
  () => {
    if (view.raf) return;
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = null;
      redraw();
    });
  },
  { passive: true }
);

viewport.addEventListener(
  "wheel",
  e => {
    const pinch = e.ctrlKey || e.metaKey;
    if (!pinch && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    if (e.shiftKey && !pinch) {
      viewport.scrollTop += dy;
      return;
    }
    zoomTime(Math.exp(-dy * (pinch ? .012 : .0032)), e.clientX, e.clientY);
    view.tau = pinch ? 70 : 95;
  },
  { passive: false }
);

window.addEventListener(
  "wheel",
  e => {
    if (e.ctrlKey || e.metaKey) e.preventDefault();
  },
  { passive: false }
);

for (const type of ["gesturestart", "gesturechange", "gestureend"]) {
  document.addEventListener(type, e => e.preventDefault());
}

viewport.addEventListener("mousedown", e => {
  stopMotion();
  dragging = true;
  dragMoved = false;
  dragX = e.clientX;
  dragY = e.clientY;
  viewport.classList.add("dragging");
  captureHighlight.style.display = "none";
});

window.addEventListener("mousemove", e => {
  if (!dragging) return;
  dragMoved = true;
  viewport.scrollLeft -= e.clientX - dragX;
  viewport.scrollTop -= e.clientY - dragY;
  dragX = e.clientX;
  dragY = e.clientY;
});

window.addEventListener("mouseup", e => {
  dragging = false;
  viewport.classList.remove("dragging");
});

viewport.addEventListener("scroll", () => setHoverRow(null, true), { passive: true });

const onPlotHover = e => {
  if (document.body.classList.contains("loading")) return;
  if (dragging || overviewDrag || e.target.closest("#timeline-overview")) {
    viewport.classList.remove("expandable", "over-capture");
    return hideHover();
  }
  moveGuide(e.clientX);

  const { x, y } = plotPoint(e);
  const over = rowAt(y)?.expand;
  viewport.classList.toggle(
    "expandable",
    Boolean(over && x >= over.x0 && x <= over.x1)
  );
  const row = rowAt(y);
  const capture = captureNear(row, x);
  viewport.classList.toggle("over-capture", !!capture);

  if (!row) return hideHover();
  hoverStopNext = capture ? capture.x : Infinity;
  if (row === hoverRow && hoverGoal) startTween();
  setHoverRow(row);
  if (!capture) {
    showHostPopover(row.host, e.clientX, e.clientY, xToDate(x));
    captureHighlight.style.display = "none";
    return;
  }

  if (capture.live) showLivePopover(row.host, e.clientX, e.clientY);
  else showCapturePopover(row.host, capture, e.clientX, e.clientY);
  const rect = plotCanvas.getBoundingClientRect();
  captureHighlight.classList.toggle("live", Boolean(capture.live));
  captureHighlight.style.left = `${rect.left + capture.x - viewport.scrollLeft}px`;
  captureHighlight.style.top = `${rect.top + capture.y - viewport.scrollTop}px`;
  if (!timeGuide.hidden && timeGuide.style.top === `${viewport.getBoundingClientRect().top}px`)
    timeGuide.style.left = `${Math.round(rect.left + capture.x - viewport.scrollLeft)}px`;
  if (captureHighlight.style.display !== "block")
    captureHighlight.style.display = "block";
};

let hoverEvent = null;
let hoverFrame = 0;

viewport.addEventListener("mousemove", e => {
  hoverEvent = e;
  if (hoverFrame) return;
  hoverFrame = requestAnimationFrame(() => {
    hoverFrame = 0;
    if (hoverEvent) onPlotHover(hoverEvent);
  });
});

viewport.addEventListener("mouseleave", () => {
  hoverEvent = null;
  hideHover();
});

viewport.addEventListener("click", e => {
  if (dragMoved) return;
  if (pxPerYear < fitPx * ZOOMED_OUT) {
    zoomTime(CLICK_ZOOM, e.clientX, e.clientY);
    view.tau = 170;
    return;
  }
  const { x, y } = plotPoint(e);
  const row = rowAt(y);
  if (row?.expand && x >= row.expand.x0 && x <= row.expand.x1)
    return isolateHost(row.expand.host);
  const capture = captureNear(row, x);
  if (capture) return openViewer(row.host, capture.live ? null : capture.memento);
  if (row && row.host && row.type !== "band") {
    zoomToHost(row);
  }
});

/* ------------------- Keyboard ------------------- */

const viewportCentre = () => {
  const rect = viewport.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

const ZOOM_KEYS = new Set(["+", "=", "-", "_", "0"]);

const KEY_ACTIONS = {
  arrowleft: () => panBy(-160, 0),
  arrowright: () => panBy(160, 0),
  arrowup: () => panBy(0, -160),
  arrowdown: () => panBy(0, 160),
  "+": () => zoomTime(1.2, viewportCentre().x),
  "=": () => zoomTime(1.2, viewportCentre().x),
  "-": () => zoomTime(1 / 1.2, viewportCentre().x),
  _: () => zoomTime(1 / 1.2, viewportCentre().x),
  0: () => fitView(),
  l: () => {
    liveExtended = !liveExtended;
    refresh();
  },
};

const closeTopmost = () => {
  if (!viewMenu.hidden) viewMenu.hidden = true;
  else if (!sortMenu.hidden) sortMenu.hidden = true;
  else if (!archivesMenu.hidden) archivesMenu.hidden = true;
  else if (!scopesMenu.hidden) scopesMenu.hidden = true;
  else if (isViewerOpen()) closeViewer();
};

document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && ZOOM_KEYS.has(e.key)) e.preventDefault();
  if (e.key === "Escape") return closeTopmost();
  if (isViewerOpen()) {
    if (e.key === "ArrowLeft") stepViewer(-1);
    if (e.key === "ArrowRight") stepViewer(1);
    return;
  }
  if (e.target.matches("input, select")) return;
  KEY_ACTIONS[e.key.toLowerCase()]?.();
});

/* ------------------- Popover ------------------- */

let popoverHtml = "";

const showPopover = (html, clientX, clientY) => {
  if (html !== popoverHtml) {
    popover.innerHTML = html;
    popoverHtml = html;
  }
  placePopover(clientX, clientY);
};

const placePopover = (clientX, clientY) => {
  const offset = 18;
  const margin = SPACE[4];
  popover.style.display = "block";
  const { offsetWidth: w, offsetHeight: h } = popover;
  const maxLeft = window.innerWidth - w - margin;
  const maxTop = window.innerHeight - h - margin;
  const left =
    clientX + offset <= maxLeft ? clientX + offset : clientX - w - offset;
  const top =
    clientY + offset <= maxTop ? clientY + offset : clientY - h - offset;
  popover.style.left = `${clamp(left, margin, maxLeft)}px`;
  popover.style.top = `${clamp(top, margin, maxTop)}px`;
};

/* ------------------- Insights ------------------- */

const RHYTHM_BINS = 28;
const insightCache = new Map();
let rankKey = null;
let rankTables = null;

const ranks = () => {
  if (rankKey === mergedHosts) return rankTables;
  rankKey = mergedHosts;
  rankTables = {
    span: Float64Array.from(mergedHosts, h => h.lastMs - h.firstMs).sort(),
    captures: Float64Array.from(mergedHosts, h => h.captures).sort(),
  };
  return rankTables;
};

const percentBelow = (sorted, value) =>
  Math.round((lowerBound(sorted, value) / Math.max(1, sorted.length)) * 100);

const HEAT_BINS = 180;
const HEAT_STOPS = [[0, [62, 154, 44]], [.38, [140, 224, 0]], [.68, [255, 169, 0]], [1, [219, 47, 47]]];

const heatColour = (n, max) => {
  if (!n) return "transparent";
  const t = Math.sqrt(n / max);
  let i = 1;
  while (i < HEAT_STOPS.length - 1 && t > HEAT_STOPS[i][0]) i++;
  const [t0, c0] = HEAT_STOPS[i - 1];
  const [t1, c1] = HEAT_STOPS[i];
  const f = clamp((t - t0) / (t1 - t0), 0, 1);
  return `rgb(${c0.map((v, k) => Math.round(v + (c1[k] - v) * f)).join(",")})`;
};

const heatGradient = (bins, max) => {
  const stops = [];
  let from = 0;
  for (let i = 1; i <= bins.length; i++) {
    if (i < bins.length && bins[i] === bins[from]) continue;
    const colour = heatColour(bins[from], max);
    stops.push(`${colour} ${((from / bins.length) * 100).toFixed(2)}% ${((i / bins.length) * 100).toFixed(2)}%`);
    from = i;
  }
  return `linear-gradient(to right,${stops.join(",")})`;
};

const hostInsights = host => {
  const cached = insightCache.get(host);
  if (cached) return cached;
  const marks = [];
  const flags = mementoStore?.changed;
  for (const seg of segmentsOf(host)) {
    if (seg.mStart >= 0 && mementoStore) {
      const step = Math.max(1, Math.ceil((seg.mEnd - seg.mStart) / 4000));
      for (let k = seg.mStart; k < seg.mEnd; k += step)
        marks.push([mementoStore.times[k], !flags || flags[k] === 1]);
    } else marks.push([seg.firstMs, true], [seg.lastMs, true]);
  }
  marks.sort((x, y) => x[0] - y[0]);
  const times = marks.map(m => m[0]);
  const from = host.firstMs;
  const span = Math.max(1, host.lastMs - from);
  const bins = new Array(RHYTHM_BINS).fill(0);
  let gap = 0;
  let gapAt = from;
  times.forEach((t, i) => {
    bins[Math.min(RHYTHM_BINS - 1, Math.floor(((t - from) / span) * RHYTHM_BINS))]++;
    if (i && t - times[i - 1] > gap) {
      gap = t - times[i - 1];
      gapAt = times[i - 1];
    }
  });
  const y0 = new Date(host.firstMs).getFullYear();
  const years = new Date(host.lastMs).getFullYear() - y0 + 1;
  const months = new Uint16Array(years * 12);
  for (const t of times) {
    const d = new Date(t);
    months[(d.getFullYear() - y0) * 12 + d.getMonth()]++;
  }
  const nb = clamp(Math.round(span / (7 * DAY_MS)), 48, HEAT_BINS);
  const heat = new Uint16Array(nb);
  const slot = t => Math.min(nb - 1, Math.floor(((t - from) / span) * nb));
  for (const t of times) heat[slot(t)]++;
  const heatMax = Math.max(6, ...heat);
  const heatBackground = heatGradient(heat, heatMax);
  const shares = new Map();
  for (const seg of segmentsOf(host)) {
    const name = seg.archive || host.archive || "Archive";
    shares.set(name, (shares.get(name) || 0) + (seg.mStart >= 0 ? seg.mEnd - seg.mStart : 2));
  }
  const sources = [...shares].map(([name, count]) => ({ name, count })).sort((x, y) => y.count - x.count);
  const peak = Math.max(...bins);
  const busiest = bins.indexOf(peak);
  const table = ranks();
  const first = eraAt(host.firstMs);
  const last = eraAt(host.lastMs);
  const insights = {
    bins,
    y0,
    years,
    months,
    heatBackground,
    sources,
    peak,
    busiestAt: from + ((busiest + .5) / RHYTHM_BINS) * span,
    gap,
    gapAt,
    longer: percentBelow(table.span, host.lastMs - host.firstMs),
    moreCaptured: percentBelow(table.captures, host.captures),
    era: first && last ? (first === last ? first.label : `${first.label} → ${last.label}`) : "",
  };
  if (insightCache.size > 200) insightCache.delete(insightCache.keys().next().value);
  insightCache.set(host, insights);
  return insights;
};

const archiveList = (insights, active = null) => {
  const total = Math.max(1, insights.sources.reduce((sum, s) => sum + s.count, 0));
  const top = insights.sources.slice(0, 4);
  const rows = top
    .map(s => {
      const share = Math.max(1, Math.round((s.count / total) * 100));
      const dim = active && s.name !== active ? ' style="color:var(--fg-muted)"' : "";
      return `<p class="popover__archive"${dim}><span>${esc(archiveLabel(s.name))}</span><em>${share}%</em></p>`;
    })
    .join("");
  const rest = insights.sources.length - top.length;
  return `<h4 class="popover__label">Archives</h4>${rows}${rest > 0 ? `<p class="popover__sources">+${rest} more</p>` : ""}`;
};

const openRow = (label, on) =>
  `<p class="popover__archive popover__open${on ? " on" : ""}"><span>${esc(label)}</span><i class="chev right"></i></p>`;

const openInList = (insights, active, live = false) => {
  const sources = insights.sources.slice().sort((a, b) => (b.name === active) - (a.name === active));
  const top = sources.slice(0, live ? 3 : 4);
  const rows = [
    ...(live ? [openRow("Live site", true)] : []),
    ...top.map(src => openRow(archiveLabel(src.name), src.name === active)),
  ].join("");
  const rest = sources.length - top.length;
  return `${rows}${rest > 0 ? `<p class="popover__sources">+${rest} more</p>` : ""}`;
};

const stat = (label, value, active = false) =>
  `<div${active ? ' class="active"' : ""}><dt>${label}</dt><dd>${value}</dd></div>`;

const statCols = count => (count <= 3 ? count : count % 2 === 0 && count !== 6 ? 2 : 3);

const statList = cells => `<dl class="popover__stats list">${cells.join("")}</dl>`;

const CARD = `<article class="popover__card">
  <header class="popover__head"><span class="popover__host"></span><span class="popover__span"></span></header>
  <figure class="popover__heat"></figure>
  <dl class="popover__stats"></dl>
  <section class="popover__more"><section class="popover__section popover__archives"></section></section>
</article>`;
let cardHost = null;
let cardKind = null;
let cardTimer = 0;

let cardSettle = 0;
let cardPointer = null;

let cardSettleOn = false;

const showCard = ({ kind, host, insights, right, f, reading, facts, archives = "" }, clientX, clientY) => {
  let card = popover.querySelector(".popover__card");
  const fresh = !card;
  if (fresh) {
    popover.innerHTML = CARD;
    popoverHtml = null;
    card = popover.firstElementChild;
    cardHost = cardKind = null;
  }
  const morph = !fresh && cardKind !== kind;
  const same = !fresh && !morph && cardHost === host;
  const h0 = card.offsetHeight;
  const put = (el, value, html) => {
    if (el._v === value) return;
    el._v = value;
    if (html) el.innerHTML = value;
    else el.textContent = value;
    if (morph) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
  };
  const q = sel => card.querySelector(sel);
  put(q(".popover__host"), `<i class="square ${host.live ? "ok" : "none"}"></i><span>${esc(shownUrl(host.host))}</span>`, true);
  put(q(".popover__span"), right, true);
  q(".popover__stats").className = `popover__stats c${statCols(facts.length)}`;
  put(q(".popover__stats"), facts.join(""), true);
  put(q(".popover__archives"), archives, true);
  if (cardHost !== host) q(".popover__heat").style.background = insights.heatBackground;
  cardHost = host;
  cardKind = kind;
  q(".popover__heat").style.setProperty("--f", f.toFixed(4));
  if (morph) {
    card.classList.add("morph");
    clearTimeout(cardTimer);
    cardTimer = setTimeout(() => card.classList.remove("morph"), 260);
  }
  const h1 = card.offsetHeight;
  if (morph && h0 && h0 !== h1)
    card.animate([{ height: `${h0}px` }, { height: `${h1}px` }], { duration: 220, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
  placePopover(clientX, clientY);
  cardPointer = [clientX, clientY];
  if (same && (card.classList.contains("settled") || cardSettleOn)) return;
  card.classList.remove("settled");
  clearTimeout(cardSettle);
  cardSettleOn = false;
  if (archives) {
    cardSettleOn = true;
    cardSettle = setTimeout(() => {
      cardSettleOn = false;
      if (popover.style.display === "none") return;
      card.classList.add("settled");
      setTimeout(() => cardPointer && placePopover(...cardPointer), 260);
    }, 450);
  }
};

const showHostPopover = (host, clientX, clientY, atMs) => {
  const insights = hostInsights(host);
  const at = clamp(atMs, host.firstMs, host.lastMs);
  const d = new Date(at);
  const n = insights.months[(d.getFullYear() - insights.y0) * 12 + d.getMonth()];
  const when = d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  showCard(
    {
      kind: "host",
      host,
      insights,
      right: host.live ? "Live" : "Archived",
      f: clamp((at - host.firstMs) / Math.max(1, host.lastMs - host.firstMs), 0, 1),
      reading: `${when} · ${n ? `${n} capture${n === 1 ? "" : "s"}` : "none"}`,
      facts:
        [
          stat("First observed", prettyDate(host.firstMs)),
          stat("Last observed", prettyDate(host.lastMs)),
          stat("Captures", host.captures.toLocaleString())
        ],
      archives: archiveList(insights),
    },
    clientX,
    clientY
  );
};

const showCapturePopover = (host, capture, clientX, clientY) => {
  const { memento, seg, k } = capture;
  const insights = hostInsights(host);
  let position = stat("Capture", "1 of 1");
  let since = stat("Since previous", "First capture");
  if (seg && seg.mStart >= 0 && mementoStore) {
    position = stat("Capture", `${(k - seg.mStart + 1).toLocaleString()} of ${(seg.mEnd - seg.mStart).toLocaleString()}`);
    if (k > seg.mStart) since = stat("Since previous", formatSpan(memento.ms - mementoStore.times[k - 1]) || "same day");
  }
  showCard(
    {
      kind: "capture",
      host,
      insights,
      right: prettyDateTime(memento.ms),
      f: clamp((memento.ms - host.firstMs) / Math.max(1, host.lastMs - host.firstMs), 0, 1),
      reading: prettyDateTime(memento.ms),
      facts: [position, since, stat("Content", memento.changed === false ? "Unchanged" : "New version")],
      archives: openInList(insights, memento.archive),
    },
    clientX,
    clientY
  );
};

const showLivePopover = (host, clientX, clientY) => {
  const insights = hostInsights(host);
  showCard(
    {
      kind: "capture",
      host,
      insights,
      right: prettyDate(collectedMs),
      f: 1,
      reading: prettyDate(collectedMs),
      facts: [
        stat("Capture", "Live now"),
        stat("Since previous", formatSpan(collectedMs - host.lastMs) || "same day"),
        stat("Content", "Live site"),
      ],
      archives: openInList(insights, null, true),
    },
    clientX,
    clientY
  );
};

/* ------------------- Viewer ------------------- */

const isViewerOpen = () => {
  return !viewerDialog.hidden;
};

const openViewer = (host, memento) => {
  const mementos = mementosOf(host);
  viewerHost = host;
  viewerMementos = host.live
    ? mementos.concat({ ms: collectedMs, live: true })
    : mementos;
  viewerIndex = memento
    ? Math.max(0, viewerMementos.findIndex(m => m.ms === memento.ms && m.archive === memento.archive))
    : viewerMementos.length - 1;
  const from = popover.style.display !== "none" && popover.firstElementChild ? popover : null;
  const origin = from?.getBoundingClientRect();
  const ghost = from ? from.firstElementChild.cloneNode(true) : null;
  viewerDialog.hidden = false;
  hideHover();
  showViewerCapture();
  if (ghost) morphIntoViewer(ghost, origin);
};

const morphIntoViewer = (card, from) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const dialog = viewerDialog.querySelector(".dialog");
  const to = dialog.getBoundingClientRect();
  const ghost = document.createElement("div");
  ghost.className = "morph-ghost";
  ghost.append(card);
  Object.assign(ghost.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(ghost);
  const timing = { duration: MORPH_MS, easing: "linear", fill: "both" };
  const ease = "cubic-bezier(.3, .0, .2, 1)";
  const radius = "round var(--radius-lg)";
  const clip = (t, r, b, l) => `inset(${t}px ${r}px ${b}px ${l}px ${radius})`;
  const open = { top: from.top - to.top, right: to.right - from.right, bottom: to.bottom - from.bottom, left: from.left - to.left };
  viewerDialog.animate({ opacity: [0, 1] }, { duration: MORPH_MS * .5, easing: "ease-out" });
  dialog.animate(
    [
      { clipPath: clip(open.top, open.right, open.bottom, open.left), easing: ease },
      { clipPath: clip(open.top, 0, open.bottom, 0), offset: .5, easing: ease },
      { clipPath: clip(0, 0, 0, 0) },
    ],
    timing
  );
  const box = ghost.animate(
    [
      { left: `${from.left}px`, width: `${from.width}px`, top: `${from.top}px`, height: `${from.height}px`, easing: ease },
      { left: `${to.left}px`, width: `${to.width}px`, top: `${from.top}px`, height: `${from.height}px`, offset: .5, easing: ease },
      { left: `${to.left}px`, width: `${to.width}px`, top: `${to.top}px`, height: `${to.height}px` },
    ],
    timing
  );
  card.animate({ opacity: [1, 0] }, { duration: MORPH_MS * .3, easing: "ease-out", fill: "forwards" });
  ghost.animate({ opacity: [1, 1, 0], offset: [0, .7, 1] }, { duration: MORPH_MS, easing: "ease-in" });
  box.onfinish = () => ghost.remove();
  box.oncancel = () => ghost.remove();
};

const closeViewer = () => {
  viewerDialog.hidden = true;
  viewerMessage.classList.remove("loading");
  viewerFrame.src = "about:blank";
  viewerHost = null;
  viewerMementos = [];
  viewerIndex = -1;
  history.replaceState(null, "", location.pathname + location.search);
};

const stepViewer = delta => {
  const next = viewerIndex + delta;
  if (next < 0 || next >= viewerMementos.length) return;
  viewerIndex = next;
  showViewerCapture();
};

let viewerTick = 0;

const WASTEBACK = "";

const linkCapture = memento => {
  viewerMeasureLink.hidden = true;
  if (memento.live) return history.replaceState(null, "", location.pathname + location.search);

  const link = toLink({
    url: targetUrl(memento.url || viewerHost.url || viewerHost.host),
    from: toStamp(new Date(memento.ms)),
    archive: memento.archiveId,
  });
  history.replaceState(null, "", link);
  if (!WASTEBACK) return;
  viewerMeasureLink.href = WASTEBACK + link;
  viewerMeasureLink.hidden = false;
};

const openLink = () => {
  const { url, from, archive } = fromLink(location.hash);
  if (!url) return;
  skipIntro();

  const wanted = address(targetUrl(url));
  const found = mergedHosts
    .filter(host => address(targetUrl(host.url || host.host)) === wanted)
    .flatMap(host => mementosOf(host).map(memento => ({ host, memento })));
  if (!found.length) return;

  const held = found.filter(({ memento }) => memento.archiveId === archive);
  const ms = from ? +fromStamp(from) : Date.now();
  const away = ({ memento }) => Math.abs(memento.ms - ms);
  const { host, memento } = (held.length ? held : found).reduce((a, b) => (away(b) < away(a) ? b : a));
  openViewer(host, memento);
};

const showViewerCapture = async () => {
  const memento = viewerMementos[viewerIndex];
  if (!memento || !viewerHost) return;
  const requestId = ++viewerRequestId;

  viewerHostEl.textContent = shownUrl(viewerHost.host);
  viewerArchiveEl.textContent = memento.live ? "Live web" : archiveLabel(memento.archive);
  viewerDateEl.textContent = memento.live
    ? `Live at ${prettyDate(memento.ms)}`
    : prettyDateTime(memento.ms);
  viewerCountEl.textContent = `${(viewerIndex + 1).toLocaleString()} / ${viewerMementos.length.toLocaleString()}`;
  viewerPrevButton.disabled = viewerIndex === 0;
  viewerNextButton.disabled = viewerIndex === viewerMementos.length - 1;
  viewerMessage.innerHTML = `<div class="progress"><div class="progress__head"><span class="progress__name">${esc(shownUrl(viewerHost.host))}</span></div><div class="bar"><i></i></div><p class="progress__msg">Loading 0%</p></div>`;
  clearInterval(viewerTick);
  const viewerStart = performance.now();
  viewerTick = setInterval(() => {
    const bar = viewerMessage.querySelector(".bar");
    if (!bar || !viewerMessage.classList.contains("loading") || viewerMessage.hidden)
      return clearInterval(viewerTick);
    const pct = Math.round(90 * (1 - Math.exp(-(performance.now() - viewerStart) / 2500)));
    bar.classList.remove("indet");
    bar.firstElementChild.style.width = `${pct}%`;
    viewerMessage.querySelector(".progress__msg").textContent = `Loading ${pct}%`;
  }, 100);
  viewerMessage.classList.add("loading");
  viewerMessage.hidden = false;
  viewerExternalLink.removeAttribute("href");
  linkCapture(memento);

  if (memento.live) {
    const url = targetUrl(viewerHost.url || viewerHost.host).replace(
      /^http:\/\//i,
      "https://"
    );
    viewerExternalLink.href = url;
    viewerFrame.src = url;
    return;
  }

  const resolved = await resolveReplay(memento.archiveId, memento.archive);
  if (requestId !== viewerRequestId) return;

  const url = replayUrl(
    resolved,
    toWayback(memento.ms),
    memento.url || viewerHost.url || viewerHost.host,
    "noToolbar"
  );
  viewerExternalLink.href = url;
  if (resolved && !resolved.replay.noToolbar) {
    viewerMessage.classList.remove("loading");
    viewerMessage.textContent = `${archiveLabel(memento.archive)} doesn't offer a toolbar-free view, so it can't be shown here. Use “Open in new tab ↗” instead.`;
    return;
  }
  viewerFrame.src = url;
};

viewerFrame.addEventListener("load", () => {
  viewerMessage.hidden = true;
  viewerMessage.classList.remove("loading");
});
viewerPrevButton.addEventListener("click", () => stepViewer(-1));
viewerNextButton.addEventListener("click", () => stepViewer(1));
$("viewer-reload-button").addEventListener("click", showViewerCapture);
viewerCloseButton.addEventListener("click", closeViewer);
viewerDialog.addEventListener("click", e => {
  if (e.target === viewerDialog) closeViewer();
});

/* ------------------- Filters ------------------- */

const buildArchiveFilter = () => {
  allArchives = [...new Set(hosts.map(h => h.archive))].sort((a, b) =>
    archiveParts(a).code.localeCompare(archiveParts(b).code)
  );
  archivesList.innerHTML = allArchives
    .map(
      name => `<label class="menu-option on">
        <input type="checkbox" value="${esc(name)}" checked>
        ${(() => { const { code, name: full } = archiveParts(name); return `<span class="menu-code">${esc(code)}</span><span class="menu-label"><span>${esc(full)}</span></span>`; })()}
      </label>`
    )
    .join("");
  setAllArchives(true);
};

const MARQ_IN_ROW = ".menu-label";
const MARQ_ROWS = ".menu-option";

function marquee(el) {
  if (el.querySelector(".marquee")) return null;
  const w = el.scrollWidth, d = w - el.clientWidth;
  if (d <= 4) return null;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { if (!el.title && !el.dataset.tip) el.title = el.textContent; return null; }
  const orig = el.innerHTML, gap = 40;
  el.classList.add("scrolling");
  el.innerHTML = `<span class="marquee"><span>${orig}</span><span aria-hidden="true">${orig}</span></span>`;
  const move = el.firstElementChild.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-(w + gap)}px)` }], { duration: (w + gap) / 40 * 1000, delay: 500, iterations: Infinity });
  const fade = el.animate([{ "--fade-l": "0px" }, { "--fade-l": "16px" }], { duration: 200, delay: 500, fill: "forwards" });
  return () => { move.cancel(); fade.cancel(); el.classList.remove("scrolling"); if (el.querySelector(".marquee")) el.innerHTML = orig; };
}

document.addEventListener("mouseover", e => {
  if (!e.target.closest) return;
  const row = e.target.closest(MARQ_ROWS);
  if (!row || row._marq) return;
  const stops = [...row.querySelectorAll(MARQ_IN_ROW)].map(marquee).filter(Boolean);
  if (!stops.length) return;
  row._marq = true;
  const leave = ev => { if (row.contains(ev.relatedTarget)) return; row.removeEventListener("mouseout", leave); row._marq = false; stops.forEach(f => f()); };
  row.addEventListener("mouseout", leave);
});

const renameArchives = () => {
  const lists = [hosts, largeBase?.list ?? []];
  const renamed = new Map();
  for (const list of lists)
    for (const host of list) {
      const name = archiveTitles.get(host.archiveId)?.name;
      if (!name || name === host.archive) continue;
      renamed.set(host.archive, name);
      host.archive = name;
      host.mementos = null;
    }
  if (!renamed.size) return;
  for (const host of mergedHosts) {
    if (!host.parts) continue;
    host.archive = host.parts[0].archive;
    host.archives = [...new Set(host.parts.map(part => part.archive))];
    host.mementos = null;
  }
  const kept =
    selectedArchives.size === allArchives.length
      ? null
      : new Set([...selectedArchives].map(name => renamed.get(name) || name));
  buildArchiveFilter();
  if (kept) selectArchives([...kept]);
  sortedCache.clear();
  chartCache.clear();
  if (playingIntro) computeVisible();
  else refresh();
};

const setAllArchives = checked => {
  selectArchives(checked ? allArchives : []);
};

const selectArchives = names => {
  selectedArchives = new Set(names);
  for (const input of archivesList.querySelectorAll("input")) {
    input.checked = selectedArchives.has(input.value);
    input.closest(".menu-option").classList.toggle("on", input.checked);
  }
};

const syncArchiveLayout = () => {
  archivesMergedButton.setAttribute("aria-pressed", String(!archivesSeparate));
  archivesSeparateButton.setAttribute("aria-pressed", String(archivesSeparate));
};

const setArchiveLayout = separate => {
  if (archivesSeparate === separate) return;
  archivesSeparate = separate;
  syncArchiveLayout();
  computeVisible();
  rowHeight = fitRowHeight(visible.length);
  refresh();
};

archivesMergedButton.addEventListener("click", () => setArchiveLayout(false));
archivesSeparateButton.addEventListener("click", () => setArchiveLayout(true));

archivesList.addEventListener("change", e => {
  const checkbox = e.target;
  if (!checkbox.matches("input[type=checkbox]")) return;
  if (checkbox.checked) selectedArchives.add(checkbox.value);
  else selectedArchives.delete(checkbox.value);
  checkbox.closest(".menu-option").classList.toggle("on", checkbox.checked);
  refresh();
});

archivesAllButton.addEventListener("click", () => {
  setAllArchives(true);
  refresh();
});

archivesNoneButton.addEventListener("click", () => {
  setAllArchives(false);
  refresh();
});

const splitURL = address => {
  const cut = address.search(/[/?#]/);
  const authority = cut < 0 ? address : address.slice(0, cut);
  const path = cut < 0 ? "" : address.slice(cut);
  const hostname = authority
    .toLowerCase()
    .replace(/^.*@/, "")
    .replace(/:\d+$/, "")
    .replace(/^www\d*\./, "");
  return { hostname, path };
};

const commonSuffix = names => {
  if (!names.length) return "";
  let labels = names[0].split(".");
  for (const name of names) {
    const parts = name.split(".");
    let n = 0;
    while (
      n < labels.length &&
      n < parts.length &&
      labels[labels.length - 1 - n] === parts[parts.length - 1 - n]
    )
      n++;
    labels = labels.slice(labels.length - n);
    if (!labels.length) break;
  }
  return labels.length >= 2 ? labels.join(".") : "";
};

const classifyScopes = rows => {
  const parsed = rows.map(row => splitURL(row.host));
  const names = new Set(parsed.map(p => p.hostname));
  const base = commonSuffix([...names]);
  siteBase = names.has(base) ? base : "";
  if (base) names.add(base);

  const hasParent = hostname => {
    const labels = hostname.split(".");
    for (let i = 1; i <= labels.length - 2; i++)
      if (names.has(labels.slice(i).join("."))) return true;
    return false;
  };

  rows.forEach((row, i) => {
    const { hostname, path } = parsed[i];
    row.scope =
      path && path !== "/" ? "deep" : hasParent(hostname) ? "hosts" : "root";
    if (row.parts) for (const part of row.parts) part.scope = row.scope;
  });
};

const buildScopeFilter = () => {
  scopeCounts = new Map(SCOPES.map(s => [s.id, 0]));
  for (const host of mergedHosts) bump(scopeCounts, host.scope);
  scopesList.innerHTML = SCOPES.map(({ id, label, hint }) => {
    const count = scopeCounts.get(id);
    return `<label class="menu-option${count ? " on" : " disabled"}">
        <input type="checkbox" value="${id}" ${count ? "checked" : "disabled"}>
        <span class="menu-label"><span>${label}<span class="badge">${count.toLocaleString()}</span></span><small>${hint}</small></span>
      </label>`;
  }).join("");
  setAllScopes();
};

const setAllScopes = () => {
  selectScopes(SCOPES.map(s => s.id));
};

const selectScopes = ids => {
  selectedScopes = new Set(ids);
  for (const input of scopesList.querySelectorAll("input:not(:disabled)")) {
    input.checked = selectedScopes.has(input.value);
    input.closest(".menu-option").classList.toggle("on", input.checked);
  }
};

scopesList.addEventListener("change", e => {
  const checkbox = e.target;
  if (!checkbox.matches("input[type=checkbox]")) return;
  if (checkbox.checked) selectedScopes.add(checkbox.value);
  else selectedScopes.delete(checkbox.value);
  checkbox.closest(".menu-option").classList.toggle("on", checkbox.checked);
  computeVisible();
  rowHeight = fitRowHeight(visible.length);
  refresh();
});

const PICKERS = [
  { root: viewPicker, trigger: viewButton, panel: viewMenu },
  { root: sortPicker, trigger: sortButton, panel: sortMenu },
  { root: archivesPicker, trigger: archivesButton, panel: archivesMenu },
  { root: scopesPicker, trigger: scopesButton, panel: scopesMenu },
  { root: $("import-picker"), trigger: uploadButton, panel: importMenu },
];

for (const { trigger, panel } of PICKERS) {
  trigger.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
  });
  new MutationObserver(() => trigger.setAttribute("aria-expanded", String(!panel.hidden))).observe(panel, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
}

document.addEventListener("click", e => {
  for (const { root, panel } of PICKERS) {
    if (!panel.hidden && !root.contains(e.target)) {
      panel.hidden = true;
    }
  }
});

/* ------------------- Chart views ------------------- */

const CHART_FONT_SM = `${cssToken("--size-small") || "13.5px"} ${SANS}`;
const CHART_FONT_MD = CHART_FONT_SM;
const CHART_GUTTER = SPACE[3];
const CHART_LEFT = SPACE[6] * 2;
const CODE_W = SPACE[6] * 2;
const LABEL_COL = SPACE[6] * 7 + SPACE[4];
const CHART_PAD = { top: OVERVIEW_H + SPACE[5], right: CHART_GUTTER, bottom: AXIS_H + SPACE[4], left: CHART_LEFT };
let chartPointer = null;
const CHART_ZOOM_MAX = 60;
const RADIAL = new Set(["spiral", "orbit", "arcs", "river", "dial", "quilt", "cadence", "relay", "loom", "family"]);
const VERTICAL = { core: 1 };
const ZOOMABLE = new Set(["growth", "archiveheat", "sky", "survival", ...RADIAL, ...Object.keys(VERTICAL)]);
const radialPan = { x: 0, y: 0 };
let chartZoom = 1;
let chartCentre = .5;
let chartPlot = { left: 0, width: 1, top: 0, height: 1 };
const chartZoomable = () => ZOOMABLE.has(viewMode);
const chartWin = () => {
  const half = .5 / chartZoom;
  chartCentre = clamp(chartCentre, half, 1 - half);
  return { f0: chartCentre - half, f1: chartCentre + half };
};
const syncChartSliders = () => {
  const frac = Math.log(chartZoom) / Math.log(CHART_ZOOM_MAX);
  timeSlider.value = String(Math.round(frac * 1000));
  drawRuler(timeSlider, clamp(frac, 0, 1));
  const radial = RADIAL.has(viewMode);
  $("time-value").textContent = radial ? `×${chartZoom.toFixed(1)}` : fmtSpan((fullEnd - fullStart) / YEAR_MS / chartZoom);
  timeSlider.closest("label").dataset.tip = radial ? "Zoom · 0 to reset" : "Time scale · 0 to reset";
};
const radialZoom = (zoom, px = 0, py = 0) => {
  const next = clamp(zoom, 1, CHART_ZOOM_MAX);
  const k = next / chartZoom;
  radialPan.x = px - k * (px - radialPan.x);
  radialPan.y = py - k * (py - radialPan.y);
  chartZoom = next;
  if (chartZoom === 1) radialPan.x = radialPan.y = 0;
  syncChartSliders();
  renderActiveView();
};
const setChartZoom = (zoom, anchor = .5) => {
  if (RADIAL.has(viewMode)) return radialZoom(zoom);
  const { f0, f1 } = chartWin();
  const at = f0 + (f1 - f0) * anchor;
  chartZoom = clamp(zoom, 1, CHART_ZOOM_MAX);
  const half = .5 / chartZoom;
  chartCentre = at - (anchor - .5) * 2 * half;
  chartWin();
  syncChartSliders();
  renderActiveView();
};
const panRadial = (dx, dy) => {
  radialPan.x += dx;
  radialPan.y += dy;
  renderActiveView();
};
const panChart = windowFrac => {
  chartCentre += windowFrac / chartZoom;
  chartWin();
  renderActiveView();
};
const resetChart = () => {
  radialPan.x = radialPan.y = 0;
  chartZoom = 1;
  chartCentre = .5;
  syncChartSliders();
  renderActiveView();
};
let chartHit = null;
let chartDrag = null;
let chartSuppressClick = false;
let chartFrame = null;

const prepareChart = (canvas, pad = {}) => {
  const section = canvas.parentElement;
  const w = Math.max(1, section.clientWidth);
  const h = Math.max(1, section.clientHeight);
  const ctx = sizeCanvas(canvas, w, h);
  ctx.clearRect(0, 0, w, h);
  const { axis = true, band = false, ...custom } = pad;
  const { top, right, bottom, left } = {
    ...CHART_PAD,
    ...(axis ? null : { bottom: SPACE[5] }),
    ...(band ? null : { top: SPACE[5] }),
    ...custom,
  };
  const plot = { left, top, right: w - right, bottom: h - bottom, axisY: h - AXIS_H + LINE + AXIS_TEXT_Y };
  ctx.strokeStyle = ink(INK_LINE);
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (band) {
    ctx.moveTo(0, OVERVIEW_H - .5);
    ctx.lineTo(w, OVERVIEW_H - .5);
  }
  if (axis) {
    ctx.moveTo(0, h - AXIS_H + .5);
    ctx.lineTo(w, h - AXIS_H + .5);
  }
  ctx.stroke();
  plot.width = Math.max(1, plot.right - plot.left);
  plot.height = Math.max(1, plot.bottom - plot.top);
  chartPlot = plot;
  let mapped = null;
  if (RADIAL.has(viewMode) && chartZoom > 1) {
    const cx0 = (plot.left + plot.right) / 2;
    const cy0 = (plot.top + plot.bottom) / 2;
    const T0 = ctx.getTransform();
    ctx.translate(cx0 + radialPan.x, cy0 + radialPan.y);
    ctx.scale(chartZoom, chartZoom);
    ctx.translate(-cx0, -cy0);
    for (const method of ["fillText", "strokeText"]) {
      const draw = CanvasRenderingContext2D.prototype[method];
      ctx[method] = (text, x, y, max) => {
        const p = ctx.getTransform().transformPoint({ x, y });
        ctx.save();
        ctx.setTransform(T0);
        draw.call(ctx, text, (p.x - T0.e) / T0.a, (p.y - T0.f) / T0.d, max);
        ctx.restore();
      };
    }
    mapped = p => ({ ...p, x: (p.x - cx0 - radialPan.x) / chartZoom + cx0, y: (p.y - cy0 - radialPan.y) / chartZoom + cy0 });
  }
  const pointer = chartPointer?.canvas === canvas ? chartPointer : null;
  const inside =
    pointer &&
    pointer.x >= plot.left &&
    pointer.x <= plot.right &&
    pointer.y >= plot.top &&
    pointer.y <= plot.bottom;
  return { ctx, w, h, plot, pointer: inside ? (mapped ? mapped(pointer) : pointer) : null };
};

const drawEmpty = (ctx, message = EMPTY_MESSAGE) => {
  ctx.fillStyle = ink(INK_MUTED);
  ctx.font = CHART_FONT_MD;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(message, ctx.canvas.clientWidth / 2, ctx.canvas.clientHeight / 2);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  hideHover();
};

const NEEDS_TWO = "Select two or more archives to see how they connect.";

const niceStep = (max, count) => {
  const raw = Math.max(1, max) / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].map(s => s * magnitude).find(s => s >= raw);
};

const yearStep = (years, maxTicks) => {
  return [1, 2, 5, 10, 20, 25, 50].find(step => years / step <= maxTicks) || 50;
};

const yearsLabel = years => `${years} yr${years === 1 ? "" : "s"}`;
const percent = value => `${Math.round(value * 100)}%`;

const drawGridY = (ctx, plot, ticks) => {
  ctx.font = CHART_FONT_SM;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (const { y, label, strong } of ticks) {
    ctx.strokeStyle = ink(strong ? INK_LINE * 1.5 : .06);
    ctx.beginPath();
    ctx.moveTo(plot.left, Math.round(y) + .5);
    ctx.lineTo(plot.right, Math.round(y) + .5);
    ctx.stroke();
    ctx.fillStyle = ink(INK_MUTED);
    ctx.fillText(label, plot.left - SPACE[3], y);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
};

const drawAxisX = (ctx, plot, ticks) => {
  ctx.font = CHART_FONT_SM;
  ctx.fillStyle = ink(INK_MUTED);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  for (const { x, label } of ticks) ctx.fillText(label, x, plot.axisY);
  ctx.textAlign = "left";
};

const relativeYearTicks = (maxMonths, xForMonth, maxTicks) => {
  const maxYears = maxMonths / 12;
  const step = yearStep(maxYears, maxTicks);
  const ticks = [];
  for (let year = 0; year <= maxYears + .001; year += step)
    ticks.push({ x: xForMonth(year * 12), label: yearsLabel(year) });
  return ticks;
};

const drawCrosshair = (ctx, plot, x) => {
  ctx.strokeStyle = ink(.4);
  ctx.beginPath();
  ctx.moveTo(Math.round(x) + .5, plot.top);
  ctx.lineTo(Math.round(x) + .5, plot.bottom);
  ctx.stroke();
};

const drawMarker = (ctx, x, y, radius = 4) => {
  ctx.fillStyle = solid(1);
  ctx.beginPath();
  squarePath(ctx, x, y, radius);
  ctx.fill();
};

const showChartPopover = (pointer, title, rows) => {
  showPopover(
    `<header class="popover__head popover__title">${esc(title)}</header>
    ${statList(rows.map(({ label, value, active }) => stat(esc(label), value, active)))}`,
    pointer.clientX,
    pointer.clientY
  );
};

const chartCache = new Map();

const cached = (name, compute) => {
  const hit = chartCache.get(name);
  if (hit && hit.source === visible && hit.live === liveExtended)
    return hit.value;
  const value = compute();
  chartCache.set(name, { source: visible, live: liveExtended, value });
  return value;
};

const eraCohorts = data => {
  const cohorts = TOP_ERAS.map(era => ({ era, born: [] }));
  for (const host of data)
    for (const cohort of cohorts)
      if (host.firstMs >= cohort.era.startMs && host.firstMs < cohort.era.endMs)
        cohort.born.push(host);
  return cohorts.filter(cohort => cohort.born.length);
};

const eraAlpha = (i, count) => .3 + .4 * (i / Math.max(1, count - 1));

const renderGrowth = () => {
  const { ctx, plot, pointer } = prepareChart(growthCanvas);
  if (!visible.length) return drawEmpty(ctx);

  const monthKey = ms => {
    const d = new Date(ms);
    return new Date(d.getFullYear(), d.getMonth(), 1).getTime();
  };
  const first = new Date(fullStart);
  const months = [];
  for (
    let m = first.getMonth(), t = monthKey(fullStart);
    t <= fullEnd;
    t = new Date(first.getFullYear(), ++m, 1).getTime()
  )
    months.push(t);

  const { born, died } = cached("growth", () => {
    const born = new Map();
    const died = new Map();
    for (const host of visible) {
      bump(born, monthKey(host.firstMs));
      if (!host.live) bump(died, monthKey(host.lastMs));
    }
    return { born, died };
  });
  let maxVal = 1;
  for (const m of months)
    maxVal = Math.max(maxVal, born.get(m) || 0, died.get(m) || 0);
  const step = niceStep(maxVal, 3);
  const top = Math.ceil(maxVal / step) * step;

  const midY = plot.top + plot.height / 2;
  const yFor = value => midY - (value / top) * (plot.height / 2);
  const { f0, f1 } = chartWin();
  const colW = plot.width / (months.length * (f1 - f0));
  const x0 = plot.left - f0 * months.length * colW;
  const barW = Math.max(1, colW - (colW > 3 ? 1 : 0));
  const hover = pointer
    ? clamp(Math.floor((pointer.x - x0) / colW), 0, months.length - 1)
    : -1;

  const ticks = [];
  for (let v = step; v <= top; v += step)
    ticks.push({ y: yFor(v), label: v.toLocaleString() });
  for (let v = step; v <= top; v += step)
    ticks.push({ y: yFor(-v), label: v.toLocaleString() });
  ticks.push({ y: midY, label: "0", strong: true });
  drawGridY(ctx, plot, ticks);

  const endYear = new Date(fullEnd).getFullYear();
  const yStep = yearStep((endYear - first.getFullYear()) * (f1 - f0), 12);
  const xForMs = ms =>
    x0 + ((ms - months[0]) / (fullEnd - months[0])) * months.length * colW;
  const yearTicks = [];
  for (
    let year = Math.ceil(first.getFullYear() / yStep) * yStep;
    year <= endYear;
    year += yStep
  )
    if (xForMs(new Date(year, 0, 1).getTime()) >= plot.left - SPACE[1] && xForMs(new Date(year, 0, 1).getTime()) <= plot.right + SPACE[1])
      yearTicks.push({ x: xForMs(new Date(year, 0, 1).getTime()), label: year });
  drawAxisX(ctx, plot, yearTicks);

  ctx.save();
  ctx.beginPath();
  ctx.rect(plot.left, plot.top - 2, plot.width, plot.height + 4);
  ctx.clip();
  if (hover >= 0) {
    ctx.fillStyle = ink(.08);
    ctx.fillRect(x0 + hover * colW - 2, plot.top, barW + 4, plot.height);
  }

  months.forEach((m, i) => {
    const x = x0 + i * colW;
    if (x < plot.left - colW || x > plot.right) return;
    const dim = hover >= 0 && i !== hover ? .75 : 1;
    ctx.fillStyle = ink(.45 * dim);
    ctx.fillRect(
      x,
      yFor(born.get(m) || 0),
      barW,
      midY - yFor(born.get(m) || 0)
    );
    ctx.fillStyle = ink(.2 * dim);
    ctx.fillRect(x, midY + 1, barW, yFor(-(died.get(m) || 0)) - midY);
  });
  ctx.restore();

  if (!pointer) return hideHover();
  const m = months[hover];
  showChartPopover(
    pointer,
    new Date(m).toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
    [
      {
        label: "First captured",
        value: (born.get(m) || 0).toLocaleString(),
        alpha: .45,
        kind: "rect",
      },
      {
        label: "Went dark",
        value: (died.get(m) || 0).toLocaleString(),
        alpha: .2,
        kind: "rect",
      },
    ]
  );
};

const kaplanMeier = spans => {
  const sorted = [...spans].sort((a, b) => a.t - b.t);
  const steps = [{ t: 0, s: 1 }];
  let atRisk = sorted.length;
  let survival = 1;
  for (let i = 0; i < sorted.length;) {
    const t = sorted[i].t;
    let deaths = 0;
    let exits = 0;
    for (; i < sorted.length && sorted[i].t === t; i++, exits++)
      if (sorted[i].died) deaths++;
    if (deaths) {
      survival *= 1 - deaths / atRisk;
      steps.push({ t, s: survival });
    }
    atRisk -= exits;
  }
  return steps;
};

const survivalAt = (steps, t) => {
  let s = 1;
  for (const step of steps) {
    if (step.t > t) break;
    s = step.s;
  }
  return s;
};

const renderSurvival = () => {
  const { ctx, plot, pointer } = prepareChart(survivalCanvas);
  const cohorts = cached("survival", () => {
    const cohorts = eraCohorts(visible);
    for (const cohort of cohorts) {
      const spans = cohort.born.map(h => ({
        t: Math.max(0, (h.lastMs - cohort.era.startMs) / MONTH_MS),
        died: !h.live,
      }));
      cohort.steps = kaplanMeier(spans);
      cohort.maxT = maxOf(spans.map(s => s.t));
    }
    return cohorts;
  });
  if (!cohorts.length) return drawEmpty(ctx);

  const maxMonths = Math.max(1, ...cohorts.map(c => c.maxT));
  const { f0, f1 } = chartWin();
  const xForMonth = months => plot.left + ((months / maxMonths - f0) / (f1 - f0)) * plot.width;
  const yFor = s => plot.top + (1 - s) * plot.height;
  const hoverMonths = pointer
    ? (f0 + ((pointer.x - plot.left) / plot.width) * (f1 - f0)) * maxMonths
    : null;

  let active = -1;
  if (pointer) {
    let best = Infinity;
    cohorts.forEach((cohort, i) => {
      if (hoverMonths > cohort.maxT) return;
      cohort.hoverS = survivalAt(cohort.steps, hoverMonths);
      const distance = Math.abs(yFor(cohort.hoverS) - pointer.y);
      if (distance < best) [best, active] = [distance, i];
    });
  }
  const alphaFor = i => {
    if (active < 0) return eraAlpha(i, cohorts.length);
    return i === active ? 1 : .2;
  };

  drawGridY(
    ctx,
    plot,
    [0, .25, .5, .75, 1].map(s => ({
      y: yFor(s),
      label: percent(s),
      strong: s === 0,
    }))
  );
  drawAxisX(ctx, plot, relativeYearTicks(maxMonths, xForMonth, 10));

  const order = cohorts.map((_, i) => i);
  if (active >= 0) order.push(order.splice(active, 1)[0]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(plot.left, 0, plot.width + 4, plot.bottom + 12);
  ctx.clip();
  for (const i of order) {
    const cohort = cohorts[i];
    let prev = 1;
    ctx.strokeStyle = ink(alphaFor(i));
    ctx.lineWidth = i === active ? 2 : 1.5;
    ctx.beginPath();
    ctx.moveTo(xForMonth(0), yFor(1));
    for (const { t, s } of cohort.steps.slice(1)) {
      ctx.lineTo(xForMonth(t), yFor(prev));
      ctx.lineTo(xForMonth(t), yFor(s));
      prev = s;
    }
    ctx.lineTo(xForMonth(cohort.maxT), yFor(prev));
    ctx.stroke();
    ctx.font = CHART_FONT_SM;
    ctx.textBaseline = "middle";
    const label = cohort.era.label;
    const lw = ctx.measureText(label).width;
    const ex = xForMonth(cohort.maxT);
    const inside = ex + 8 + lw < plot.right;
    ctx.textAlign = inside ? "left" : "right";
    ctx.lineWidth = 4;
    ctx.lineJoin = "round";
    ctx.strokeStyle = cssToken("--bg") || "#fff";
    const lx = inside ? ex + 8 : ex - 6;
    const ly = inside ? yFor(prev) : yFor(prev) - 10;
    ctx.strokeText(label, lx, ly);
    ctx.fillStyle = ink(i === active ? 1 : INK_MUTED);
    ctx.fillText(label, lx, ly);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.lineWidth = i === active ? 2 : 1.5;
  }
  ctx.restore();
  ctx.lineWidth = 1;

  if (!pointer) return hideHover();
  drawCrosshair(ctx, plot, pointer.x);
  for (const i of order)
    if (hoverMonths <= cohorts[i].maxT)
      drawMarker(ctx, pointer.x, yFor(cohorts[i].hoverS), i === active ? 4 : 3);
  showChartPopover(
    pointer,
    `${yearsLabel(Math.floor(hoverMonths / 12))} after era began`,
    cohorts.map((cohort, i) => ({
      label: cohort.era.label,
      value: hoverMonths <= cohort.maxT ? percent(cohort.hoverS) : "–",
      alpha: eraAlpha(i, cohorts.length),
      active: i === active,
    }))
  );
};

const archiveMonths = () =>
  cached("archive-heat", () => {
    const first = new Date(fullStart).getFullYear();
    const last = new Date(fullEnd).getFullYear();
    const months = (last - first + 1) * 12;
    const rows = new Map();
    const rowOf = name => {
      if (!rows.has(name)) rows.set(name, { name, bins: new Uint32Array(months), total: 0, first: Infinity, last: 0 });
      return rows.get(name);
    };
    const slot = ms => {
      const d = new Date(ms);
      return (d.getUTCFullYear() - first) * 12 + d.getUTCMonth();
    };
    const add = (row, ms) => {
      row.bins[slot(ms)]++;
      row.total++;
      if (ms < row.first) row.first = ms;
      if (ms > row.last) row.last = ms;
    };
    for (const host of visible)
      for (const seg of chartSegments(host)) {
        const row = rowOf(seg.archive || host.archive || "Archive");
        if (seg.mStart >= 0 && mementoStore) for (let k = seg.mStart; k < seg.mEnd; k++) add(row, mementoStore.times[k]);
        else {
          add(row, seg.firstMs);
          add(row, seg.lastMs);
        }
      }
    const list = [...rows.values()].sort((a, b) => a.first - b.first || b.total - a.total);
    const seen = list.flatMap(r => Array.from(r.bins).filter(Boolean)).sort((a, b) => a - b);
    const top = seen.length ? seen[Math.floor(seen.length * .97)] : 1;
    return { list, first, months, max: Math.max(4, top) };
  });

const fitText = (ctx, text, width) => {
  if (ctx.measureText(text).width <= width) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > width) s = s.slice(0, -1);
  return `${s}…`;
};

let scrollRow = -1;
let scrollSince = 0;
let labelFrame = 0;
const drawScrollLabel = (ctx, text, x, y, width, hoverIndex) => {
  const full = ctx.measureText(text).width;
  if (hoverIndex < 0 || full <= width) {
    if (hoverIndex < 0 && scrollRow === -2) scrollRow = -1;
    return ctx.fillText(fitText(ctx, text, width), x, y);
  }
  const now = performance.now();
  if (scrollRow !== hoverIndex) (scrollRow = hoverIndex), (scrollSince = now);
  const overflow = full - width + 6;
  const cycle = 500 + (overflow / 45) * 1000 + 700;
  const t = (now - scrollSince) % cycle;
  const shift = clamp(((t - 500) / 1000) * 45, 0, overflow);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y - 12, width, 24);
  ctx.clip();
  ctx.fillText(text, x - shift, y);
  ctx.restore();
  if (!labelFrame)
    labelFrame = requestAnimationFrame(() => {
      labelFrame = 0;
      if (viewMode === "archiveheat" && chartPointer) renderActiveView();
    });
};

const renderArchiveHeat = () => {
  const { ctx, plot, pointer } = prepareChart(archiveHeatCanvas, { left: LABEL_COL, band: false });
  const { list, first, months, max } = archiveMonths();
  if (!list.length) return drawEmpty(ctx);

  const gapY = SPACE[1];
  const rowH = clamp((plot.height - gapY * (list.length - 1)) / list.length, 6, 30);
  const top = plot.top + Math.max(0, (plot.height - (rowH + gapY) * list.length + gapY) / 2);
  const { f0, f1 } = chartWin();
  const colW = plot.width / (months * (f1 - f0));
  const x0 = plot.left - f0 * months * colW;
  const raw = chartPointer?.canvas === archiveHeatCanvas ? chartPointer : null;
  const labelRow = raw && raw.x < plot.left ? Math.floor((raw.y - top) / (rowH + gapY)) : pointer ? Math.floor((pointer.y - top) / (rowH + gapY)) : -1;
  const hoverRow = pointer ? Math.floor((pointer.y - top) / (rowH + gapY)) : -1;
  const hoverCol = pointer ? clamp(Math.floor((pointer.x - x0) / colW), 0, months - 1) : -1;
  const live = hoverRow >= 0 && hoverRow < list.length;

  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "middle";
  list.forEach((row, i) => {
    const y = top + i * (rowH + gapY);
    const dim = live && i !== hoverRow;
    ctx.fillStyle = ink(dim ? .3 : .85);
    const { code, name: full } = archiveParts(row.name);
    ctx.fillText(code, CHART_GUTTER, y + rowH / 2);
    drawScrollLabel(ctx, full, CHART_GUTTER + CODE_W, y + rowH / 2, LABEL_COL - CHART_GUTTER * 2 - CODE_W, i === labelRow ? i : -1);
    ctx.fillStyle = ink(.035);
    ctx.fillRect(plot.left, y, plot.width, rowH);
    ctx.globalAlpha = dim ? .35 : 1;
    for (let m = Math.max(0, Math.floor((plot.left - x0) / colW)); m < Math.min(months, Math.ceil((plot.right - x0) / colW)); m++) {
      const n = row.bins[m];
      if (!n) continue;
      ctx.fillStyle = heatColour(n, max);
      const cx = Math.max(plot.left, x0 + m * colW);
      ctx.fillRect(cx, y, Math.max(1, Math.min(plot.right, x0 + (m + 1) * colW) - cx - .4), rowH);
    }
    ctx.globalAlpha = 1;
  });
  ctx.textBaseline = "alphabetic";

  const years = months / 12;
  const step = yearStep(years * (f1 - f0), 14);
  ctx.fillStyle = ink(INK_MUTED);
  ctx.textAlign = "center";
  for (let y = 0; y < years; y += step) {
    const x = x0 + (y * 12 + 6) * colW;
    if (x < plot.left || x > plot.right) continue;
    ctx.fillText(String(first + y), x, plot.axisY);
  }
  ctx.textAlign = "left";

  if (!pointer || !live) return hideHover();
  const row = list[hoverRow];
  const n = row.bins[hoverCol];
  const year = first + Math.floor(hoverCol / 12);
  const month = new Date(Date.UTC(year, hoverCol % 12, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
  const x = x0 + (hoverCol + .5) * colW;
  ctx.strokeStyle = ink(.5);
  ctx.beginPath();
  ctx.moveTo(Math.round(x) + .5, top - 4);
  ctx.lineTo(Math.round(x) + .5, top + list.length * (rowH + gapY));
  ctx.stroke();
  showChartPopover(pointer, archiveLabel(row.name), [
    { label: month, value: `${n.toLocaleString()} capture${n === 1 ? "" : "s"}`, kind: "rect" },
    { label: "In total", value: row.total.toLocaleString(), alpha: .5, kind: "rect" },
    { label: "Active", value: `${new Date(row.first).getFullYear()} – ${new Date(row.last).getFullYear()}`, alpha: .3, kind: "rect" },
  ]);
};

const DAY_LABEL = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const MONTH_LETTERS = "JFMAMJJASOND";

const spiralDays = () =>
  cached("spiral", () => {
    const first = new Date(fullStart).getFullYear();
    const last = new Date(fullEnd).getFullYear();
    const origin = Date.UTC(first, 0, 1);
    const years = last - first + 1;
    const counts = new Uint32Array(years * 366);
    const slotOf = ms => {
      const d = new Date(ms);
      return (d.getUTCFullYear() - first) * 366 + Math.min(365, Math.floor((ms - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY_MS));
    };
    let total = 0;
    for (const host of visible)
      for (const seg of chartSegments(host)) {
        if (seg.mStart >= 0 && mementoStore) {
          for (let k = seg.mStart; k < seg.mEnd; k++) counts[slotOf(mementoStore.times[k])]++;
          total += seg.mEnd - seg.mStart;
        } else {
          counts[slotOf(seg.firstMs)]++;
          counts[slotOf(seg.lastMs)]++;
          total += 2;
        }
      }
    const seen = Array.from(counts).filter(Boolean).sort((a, b) => a - b);
    const top = seen.length ? seen[Math.floor(seen.length * .97)] : 1;
    return { first, years, origin, counts, max: Math.max(4, top), total };
  });

const renderSpiral = () => {
  const { ctx, plot, pointer } = prepareChart(spiralCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length || !mementoStore) return drawEmpty(ctx);
  const data = spiralDays();
  const { years, counts, max } = data;

  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const radius = Math.min(plot.width, plot.height) / 2 - 22;
  const r0 = radius * .14;
  const gap = (radius - r0) / years;
  const angle = frac => frac * Math.PI * 2 - Math.PI / 2;
  const at = (yearsIn, offset = 0) => {
    const a = angle(yearsIn - Math.floor(yearsIn + 1e-9));
    const r = r0 + gap * yearsIn + offset;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };

  ctx.font = CHART_FONT_SM;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let m = 0; m < 12; m++) {
    const a = angle(m / 12);
    ctx.strokeStyle = ink(.05);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r0 - 6), cy + Math.sin(a) * (r0 - 6));
    ctx.lineTo(cx + Math.cos(a) * (radius + 6), cy + Math.sin(a) * (radius + 6));
    ctx.stroke();
    const am = angle((m + .5) / 12);
    ctx.fillStyle = ink(.4);
    ctx.fillText(MONTH_LETTERS[m], cx + Math.cos(am) * (radius + 18), cy + Math.sin(am) * (radius + 18));
  }

  let hover = null;
  if (pointer) {
    const dx = pointer.x - cx;
    const dy = pointer.y - cy;
    const r = Math.hypot(dx, dy);
    if (r >= r0 - gap && r <= radius + gap) {
      const frac = (((Math.atan2(dy, dx) + Math.PI / 2) / (Math.PI * 2)) % 1 + 1) % 1;
      const turn = Math.round((r - r0) / gap - frac);
      const slot = turn * 366 + Math.min(365, Math.floor(frac * 366));
      if (turn >= 0 && turn < years) hover = { turn, frac, slot };
    }
  }

  ctx.lineCap = "butt";
  const width = Math.max(1, gap * .84);
  for (let turn = 0; turn < years; turn++) {
    for (let d = 0; d < 366; d++) {
      const n = counts[turn * 366 + d];
      const t = turn + d / 366;
      const [x0, y0] = at(t);
      const [x1, y1] = at(t + 1 / 366);
      const lit = hover && hover.slot === turn * 366 + d;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineWidth = lit ? width + 3 : width;
      ctx.strokeStyle = lit ? ink(1) : n ? heatColour(n, max) : ink(.045);
      ctx.stroke();
    }
  }

  ctx.textAlign = "left";
  for (const era of TOP_ERAS) {
    const y = (era.startMs - data.origin) / YEAR_MS;
    if (y <= 0 || y >= years) continue;
    const [x, yy] = at(y, gap * .9);
    ctx.fillStyle = solid(.8);
    ctx.beginPath();
    squarePath(ctx, x, yy, 2.5);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = `rgba(${BG},0.9)`;
    ctx.strokeText(era.label, x + 7, yy);
    ctx.lineWidth = 1;
    ctx.fillStyle = ink(.8);
    ctx.fillText(era.label, x + 7, yy);
  }

  ctx.textAlign = "center";
  ctx.fillStyle = ink(hover ? .9 : .55);
  ctx.font = CHART_FONT_MD;
  if (hover) {
    const ms = data.origin + (hover.turn * 366 + hover.frac * 366) * DAY_MS * (365.25 / 366);
    ctx.fillText(DAY_LABEL.format(ms), cx, cy - 8);
    ctx.fillStyle = ink(.5);
    ctx.font = CHART_FONT_SM;
    const n = counts[hover.slot];
    ctx.fillText(`${n.toLocaleString()} capture${n === 1 ? "" : "s"}`, cx, cy + 10);
  } else {
    ctx.fillText(data.total.toLocaleString(), cx, cy - 8);
    ctx.fillStyle = ink(.5);
    ctx.font = CHART_FONT_SM;
    ctx.fillText("captures", cx, cy + 10);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  hideHover();
};

const hashUnit = (text, salt = 0) => {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
};

const archiveCode = name => archiveParts(name).code;

const yearOrigin = year => Date.UTC(year, 0, 1);
const monthName = ms => new Date(ms).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

const coreFossils = () =>
  cached("core-fossils", () => {
    const { list, first, months } = archiveMonths();
    const column = new Map(list.map((row, i) => [row.name, i]));
    const dead = list.map(() => new Uint32Array(months));
    const marks = [];
    for (const host of visible) {
      if (host.live) continue;
      const col = column.get(host.archive);
      if (col == null) continue;
      const d = new Date(host.lastMs);
      const m = (d.getUTCFullYear() - first) * 12 + d.getUTCMonth();
      if (m < 0 || m >= months) continue;
      dead[col][m]++;
      marks.push({ col, ms: host.lastMs, u: hashUnit(host.key) });
    }
    return { dead, marks };
  });

const renderCore = () => {
  const { ctx, plot, pointer } = prepareChart(coreCanvas);
  const { list, first, months, max } = archiveMonths();
  if (!list.length) return drawEmpty(ctx);
  const { dead, marks } = coreFossils();

  const n = list.length;
  const colW = Math.min(plot.width / n, 150);
  const lead = (plot.width - colW * n) / 2;
  const bodyW = Math.max(4, colW - SPACE[2]);
  const { f0, f1 } = chartWin();
  const rowH = plot.height / (months * (f1 - f0));
  const y0 = plot.top - f0 * months * rowH;
  const colX = i => plot.left + lead + i * colW + (colW - bodyW) / 2;
  const hoverCol = pointer ? clamp(Math.floor((pointer.x - plot.left - lead) / colW), 0, n - 1) : -1;
  const hoverMonth = pointer ? clamp(Math.floor((pointer.y - y0) / rowH), 0, months - 1) : -1;

  const years = months / 12;
  const step = yearStep(years * (f1 - f0), 14);
  ctx.font = CHART_FONT_SM;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let y = 0; y < years; y += step) {
    const py = Math.round(y0 + y * 12 * rowH) + .5;
    if (py < plot.top - 1 || py > plot.bottom + 1) continue;
    ctx.strokeStyle = ink(.06);
    ctx.beginPath();
    ctx.moveTo(plot.left, py);
    ctx.lineTo(plot.right, py);
    ctx.stroke();
    ctx.fillStyle = ink(INK_MUTED);
    ctx.fillText(String(first + y), plot.left - SPACE[3], py);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, plot.top, plot.right + 8, plot.height);
  ctx.clip();
  list.forEach((row, i) => {
    const x = colX(i);
    const dim = hoverCol >= 0 && i !== hoverCol;
    const top = y0 + (Math.floor((new Date(row.first).getUTCFullYear() - first) * 12 + new Date(row.first).getUTCMonth())) * rowH;
    const bottom = y0 + ((new Date(row.last).getUTCFullYear() - first) * 12 + new Date(row.last).getUTCMonth() + 1) * rowH;
    ctx.globalAlpha = dim ? .45 : 1;
    ctx.fillStyle = ink(INK_RAISED);
    ctx.fillRect(x, top, bodyW, Math.max(1, bottom - top));
    for (let m = Math.max(0, Math.floor((plot.top - y0) / rowH)); m < Math.min(months, Math.ceil((plot.bottom - y0) / rowH)); m++) {
      const c = row.bins[m];
      if (!c) continue;
      ctx.fillStyle = heatColour(c, max);
      ctx.fillRect(x, y0 + m * rowH, bodyW, Math.ceil(rowH) + .5);
    }
    ctx.globalAlpha = 1;
  });

  const origin = yearOrigin(first);
  const spanMs = yearOrigin(first + months / 12) - origin;
  ctx.fillStyle = solid(.9);
  for (const mark of marks) {
    const x = colX(mark.col) + 3 + mark.u * Math.max(1, bodyW - 6);
    const y = y0 + ((mark.ms - origin) / spanMs) * months * rowH;
    if (y < plot.top - 2 || y > plot.bottom + 2) continue;
    ctx.beginPath();
    squarePath(ctx, x, y, 1.3);
    ctx.fill();
  }

  ctx.restore();

  ctx.font = CHART_FONT_SM;
  ctx.textAlign = "center";
  const every = Math.max(1, Math.ceil(52 / colW));
  let named = null;
  if (hoverCol >= 0) {
    const text = fitText(ctx, archiveLabel(list[hoverCol].name), 280);
    const half = ctx.measureText(text).width / 2;
    const cx = clamp(colX(hoverCol) + bodyW / 2, plot.left + half, plot.right - half);
    named = { text, cx, half };
  }
  list.forEach((row, i) => {
    if (i % every && i !== hoverCol) return;
    const x = colX(i) + bodyW / 2;
    if (named && (i === hoverCol || Math.abs(x - named.cx) < named.half + 36)) return;
    ctx.fillStyle = ink(INK_MUTED);
    ctx.fillText(archiveCode(row.name), x, plot.axisY);
  });
  if (named) {
    ctx.fillStyle = ink(1);
    ctx.fillText(named.text, named.cx, plot.axisY);
  }
  ctx.textAlign = "left";

  if (!pointer) return hideHover();
  const row = list[hoverCol];
  ctx.strokeStyle = ink(1);
  ctx.strokeRect(colX(hoverCol) + .5, y0 + hoverMonth * rowH + .5, bodyW - 1, Math.max(2, rowH - 1));
  const count = row.bins[hoverMonth];
  showChartPopover(pointer, archiveLabel(row.name), [
    { label: monthName(Date.UTC(first, hoverMonth, 1)), value: `${count.toLocaleString()} capture${count === 1 ? "" : "s"}`, kind: "rect", alpha: .55 },
    { label: "Went dark", value: dead[hoverCol][hoverMonth].toLocaleString(), kind: "rect", alpha: 1 },
    { label: "In total", value: row.total.toLocaleString(), kind: "rect", alpha: .12 },
    { label: "Active", value: `${new Date(row.first).getUTCFullYear()} – ${new Date(row.last).getUTCFullYear()}`, kind: "rect", alpha: .12 },
  ]);
};

const skyStars = () =>
  cached("sky", () => {
    const end = fullEnd;
    const stars = visible.map(host => ({
      host,
      u: hashUnit(host.key),
      life: Math.max(DAY_MS, (host.live ? end : host.lastMs) - host.firstMs),
    }));
    const maxLife = Math.max(DAY_MS, ...stars.map(s => s.life));
    return { stars, maxLife };
  });

const renderSky = () => {
  chartHit = null;
  const { ctx, plot, pointer } = prepareChart(skyCanvas, { left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { stars, maxLife } = skyStars();
  const span = Math.max(1, fullEnd - fullStart);
  const { f0, f1 } = chartWin();
  const xFor = ms => plot.left + ((((ms - fullStart) / span) - f0) / (f1 - f0)) * plot.width;
  const at = fullEnd;
  const yFor = u => plot.top + (.04 + .92 * u) * plot.height;

  let nearest = null;
  let nearestD = 12;
  for (const star of stars) {
    const h = star.host;
    const big = Math.sqrt(star.life / maxLife);
    const x = xFor(h.firstMs);
    if (x < plot.left - SPACE[1] || x > plot.right + SPACE[1]) continue;
    const y = yFor(star.u);
    let alpha;
    const r = .9 + 2.3 * big;
    if (h.live || h.lastMs >= at) {
      alpha = .45 + .5 * big;
    } else alpha = .2 + .2 * Math.exp(-(at - h.lastMs) / (2 * YEAR_MS));
    ctx.fillStyle = solid(alpha);
    ctx.beginPath();
    squarePath(ctx, x, y, r);
    ctx.fill();
    if (pointer) {
      const d = Math.hypot(pointer.x - x, pointer.y - y);
      if (d < nearestD) {
        nearestD = d;
        nearest = { star, x, y };
      }
    }
  }

  const y0 = new Date(fullStart).getUTCFullYear();
  const y1 = new Date(fullEnd).getUTCFullYear();
  const step = yearStep((y1 - y0) * (f1 - f0), 12);
  const ticks = [];
  for (let year = Math.ceil(y0 / step) * step; year <= y1; year += step) {
    const x = xFor(yearOrigin(year));
    if (x >= plot.left && x <= plot.right) ticks.push({ x, label: String(year) });
  }
  drawAxisX(ctx, plot, ticks);

  if (!pointer) return hideHover();
  chartHit = nearest ? nearest.star.host : null;
  skyCanvas.style.cursor = chartHit ? "pointer" : "";
  if (!nearest) return hideHover();
  const { host } = nearest.star;
  ctx.strokeStyle = ink(1);
  ctx.beginPath();
  squarePath(ctx, nearest.x, nearest.y, 6);
  ctx.stroke();
  showChartPopover(pointer, shownUrl(host.host), [
    { label: "First observed", value: prettyDate(host.firstMs), kind: "rect", alpha: .6 },
    { label: host.live ? "Status" : "Last observed", value: host.live ? "Live" : prettyDate(host.lastMs), kind: "rect", alpha: .6 },
    { label: "Captures", value: (host.captures || 0).toLocaleString(), kind: "rect", alpha: .6 },
  ]);
};

const trackChartPointer = e => {
  const rect = e.currentTarget.getBoundingClientRect();
  chartPointer = {
    canvas: e.currentTarget,
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
    clientX: e.clientX,
    clientY: e.clientY,
  };
  if (chartFrame) return;
  chartFrame = requestAnimationFrame(() => {
    chartFrame = null;
    renderActiveView();
  });
};

const orbitYears = () =>
  cached("orbit", () => {
    const { list, first, months } = archiveMonths();
    const years = months / 12;
    const rows = list.map(row => {
      const perYear = new Uint32Array(years);
      for (let m = 0; m < months; m++) perYear[Math.floor(m / 12)] += row.bins[m];
      return { row, perYear };
    });
    const seen = rows.flatMap(r => Array.from(r.perYear).filter(Boolean)).sort((a, b) => a - b);
    const cap = seen.length ? seen[Math.floor(seen.length * .95)] : 1;
    return { rows, first, years, cap: Math.max(1, cap) };
  });

const renderOrbit = () => {
  const { ctx, plot, pointer } = prepareChart(orbitCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { rows, first, years, cap } = orbitYears();
  if (!rows.length) return drawEmpty(ctx);
  const n = rows.length;
  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const radius = Math.min(plot.width, plot.height) / 2 - 22;
  const r0 = radius * .1;
  const gap = Math.min((radius - r0) / n, 30);
  const angle = y => ((y + .5) / years) * Math.PI * 2 - Math.PI / 2;
  const hoverRing = pointer ? Math.floor((Math.hypot(pointer.x - cx, pointer.y - cy) - r0) / gap) : -1;
  const turn = pointer ? (Math.atan2(pointer.y - cy, pointer.x - cx) + Math.PI / 2) / (Math.PI * 2) : 0;
  const hoverYear = pointer ? clamp(Math.floor((((turn % 1) + 1) % 1) * years), 0, years - 1) : -1;
  const hot = pointer && hoverRing >= 0 && hoverRing < n;

  rows.forEach(({ perYear }, i) => {
    const r = r0 + (i + .5) * gap;
    ctx.strokeStyle = ink(i === hoverRing ? .3 : .07);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let y = 0; y < years; y++) {
      const c = perYear[y];
      if (!c) continue;
      const v = Math.min(1, Math.sqrt(c / cap));
      const a = angle(y);
      ctx.fillStyle = solid(hot && y === hoverYear ? 1 : .28 + .62 * v);
      ctx.beginPath();
      squarePath(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.5 + (gap * .46 - 1.5) * v);
      ctx.fill();
    }
  });
  ctx.fillStyle = solid(1);
  ctx.beginPath();
  squarePath(ctx, cx, cy, 3);
  ctx.fill();

  ctx.font = CHART_FONT_SM;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const step = yearStep(years, 12);
  for (let y = 0; y < years; y += step) {
    const a = angle(y);
    ctx.fillStyle = ink(hot && y === hoverYear ? 1 : INK_MUTED);
    ctx.fillText(String(first + y), cx + Math.cos(a) * (radius + 16), cy + Math.sin(a) * (radius + 12));
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  if (!hot) return hideHover();
  const a = angle(hoverYear);
  ctx.strokeStyle = ink(.25);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(a) * (radius + 4), cy + Math.sin(a) * (radius + 4));
  ctx.stroke();
  const { row, perYear } = rows[hoverRing];
  const c = perYear[hoverYear];
  showChartPopover(pointer, archiveLabel(row.name), [
    { label: String(first + hoverYear), value: `${c.toLocaleString()} capture${c === 1 ? "" : "s"}`, kind: "rect", alpha: .6 },
    { label: "In total", value: row.total.toLocaleString(), kind: "rect", alpha: .2 },
    { label: "Active", value: `${new Date(row.first).getUTCFullYear()} – ${new Date(row.last).getUTCFullYear()}`, kind: "rect", alpha: .2 },
  ]);
};

const GAP_BINS = 56;
const GAP_TOP = 5.2;
const captureStats = () =>
  cached("capture-stats", () => {
    const { list } = archiveMonths();
    const index = new Map(list.map((row, i) => [row.name, i]));
    const n = list.length;
    const first = new Date(fullStart).getUTCFullYear();
    const years = new Date(fullEnd).getUTCFullYear() - first + 1;
    const hours = new Uint32Array(n * 24);
    const days = new Uint32Array(years * 366);
    const dayBy = new Uint32Array(years * 366 * n);
    const gaps = new Uint32Array(n * GAP_BINS);
    const starts = new Map();
    const startOf = y => starts.get(y) ?? (starts.set(y, Date.UTC(y, 0, 1)), starts.get(y));
    const seen = (a, ms, prev) => {
      hours[a * 24 + (Math.floor(ms / 3600000) % 24)]++;
      const y = new Date(ms).getUTCFullYear();
      const d = clamp((y - first) * 366 + Math.floor((ms - startOf(y)) / DAY_MS), 0, years * 366 - 1);
      days[d]++;
      dayBy[d * n + a]++;
      if (prev > 0) {
        const hrs = (ms - prev) / 3600000;
        const b = hrs <= 1 ? 0 : Math.min(GAP_BINS - 1, Math.floor((Math.log10(hrs) / GAP_TOP) * GAP_BINS));
        gaps[a * GAP_BINS + b]++;
      }
    };
    for (const host of visible)
      for (const seg of chartSegments(host)) {
        const a = index.get(seg.archive || host.archive || "Archive");
        if (a == null) continue;
        if (seg.mStart >= 0 && mementoStore) {
          const { times } = mementoStore;
          for (let k = seg.mStart; k < seg.mEnd; k++) seen(a, times[k], k > seg.mStart ? times[k - 1] : 0);
        } else {
          seen(a, seg.firstMs, 0);
          seen(a, seg.lastMs, seg.firstMs);
        }
      }
    return { list, n, first, years, hours, days, dayBy, gaps };
  });

const renderDial = () => {
  const { ctx, plot, pointer } = prepareChart(dialCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { list, n, hours } = captureStats();
  if (!n) return drawEmpty(ctx);
  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const R = Math.min(plot.width, plot.height) / 2 - 28;
  const r0 = R * .2;
  const ring = Math.min((R - r0) / n, 26);
  const rim = r0 + ring * n;
  const TAU = Math.PI * 2;
  let hoverRing = -1;
  let hoverHour = -1;
  if (pointer) {
    const d = Math.hypot(pointer.x - cx, pointer.y - cy);
    const i = Math.floor((d - r0) / ring);
    if (i >= 0 && i < n) {
      hoverRing = i;
      hoverHour = Math.floor((((Math.atan2(pointer.y - cy, pointer.x - cx) + Math.PI / 2) % TAU) + TAU) % TAU / TAU * 24) % 24;
    }
  }
  const total = i => { let s = 0; for (let h = 0; h < 24; h++) s += hours[i * 24 + h]; return s; };
  for (let i = 0; i < n; i++) {
    let peak = 1;
    for (let h = 0; h < 24; h++) peak = Math.max(peak, hours[i * 24 + h]);
    const inner = r0 + i * ring + 1;
    const outer = r0 + (i + 1) * ring - 1;
    for (let h = 0; h < 24; h++) {
      const c = hours[i * 24 + h];
      if (!c) continue;
      const a0 = (h / 24) * TAU - Math.PI / 2 + .012;
      const a1 = ((h + 1) / 24) * TAU - Math.PI / 2 - .012;
      const on = hoverRing < 0 || hoverRing === i;
      ctx.globalAlpha = on ? 1 : .2;
      ctx.fillStyle = heatColour(c, peak);
      ctx.beginPath();
      ctx.arc(cx, cy, outer, a0, a1);
      ctx.arc(cx, cy, inner, a1, a0, true);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  if (hoverRing >= 0 && hoverHour >= 0) {
    const a0 = (hoverHour / 24) * TAU - Math.PI / 2;
    ctx.strokeStyle = ink(1);
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, r0 + (hoverRing + 1) * ring - 1, a0, a0 + TAU / 24);
    ctx.arc(cx, cy, r0 + hoverRing * ring + 1, a0 + TAU / 24, a0, true);
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = 1;
  }
  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = ink(INK_MUTED);
  for (const h of [0, 6, 12, 18]) {
    const a = (h / 24) * TAU - Math.PI / 2;
    ctx.fillText(`${pad2(h)}:00`, cx + Math.cos(a) * (rim + 18), cy + Math.sin(a) * (rim + 18));
  }
  if (hoverRing >= 0) {
    ctx.fillStyle = ink(1);
    ctx.fillText(archiveCode(list[hoverRing].name), cx, cy - 7);
    ctx.fillStyle = ink(INK_MUTED);
    ctx.fillText(`${pad2(hoverHour)}:00 UTC`, cx, cy + 9);
  } else {
    ctx.fillText("UTC", cx, cy);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  if (hoverRing < 0) return hideHover();
  let busiest = 0;
  for (let h = 1; h < 24; h++) if (hours[hoverRing * 24 + h] > hours[hoverRing * 24 + busiest]) busiest = h;
  const c = hours[hoverRing * 24 + hoverHour];
  showChartPopover(pointer, archiveLabel(list[hoverRing].name), [
    { label: `${pad2(hoverHour)}:00 UTC`, value: c.toLocaleString(), kind: "rect", alpha: .9 },
    { label: "Of its captures", value: percent(c / (total(hoverRing) || 1)), kind: "rect", alpha: .5 },
    { label: "Busiest hour", value: `${pad2(busiest)}:00`, kind: "rect", alpha: .25 },
  ]);
};

const renderQuilt = () => {
  const { ctx, plot, pointer } = prepareChart(quiltCanvas, { axis: false, band: false, left: CHART_LEFT, bottom: SPACE[6] });
  if (!visible.length) return drawEmpty(ctx);
  const { list, n, first, years, days, dayBy } = captureStats();
  let max = 1;
  for (const c of days) if (c > max) max = c;
  const rh = plot.height / years;
  const cw = plot.width / 366;
  const lit = Math.log1p(max);
  let hy = -1;
  let hd = -1;
  if (pointer && pointer.x >= plot.left && pointer.x < plot.right && pointer.y >= plot.top && pointer.y < plot.top + rh * years) {
    hy = Math.floor((pointer.y - plot.top) / rh);
    hd = Math.floor((pointer.x - plot.left) / cw);
  }
  for (let y = 0; y < years; y++)
    for (let d = 0; d < 366; d++) {
      const c = days[y * 366 + d];
      if (!c) continue;
      ctx.fillStyle = heatColour(Math.log1p(c), lit);
      ctx.fillRect(plot.left + d * cw, plot.top + y * rh + .5, Math.max(1, cw - .5), Math.max(1, rh - 1.5));
    }
  if (hy >= 0) {
    ctx.strokeStyle = ink(1);
    ctx.strokeRect(plot.left + hd * cw - .5, plot.top + hy * rh, Math.max(cw, 2) + 1, rh - .5);
  }
  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "middle";
  ctx.textAlign = "right";
  const every = rh >= 14 ? 1 : rh >= 8 ? 2 : 5;
  for (let y = 0; y < years; y++) {
    if ((first + y) % every) continue;
    ctx.fillStyle = ink(y === hy ? 1 : INK_MUTED);
    ctx.fillText(String(first + y), plot.left - SPACE[2], plot.top + y * rh + rh / 2);
  }
  ctx.textAlign = "left";
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  MONTHS.forEach((name, m) => {
    const doy = Math.floor((Date.UTC(2001, m, 1) - Date.UTC(2001, 0, 1)) / DAY_MS) + (m > 1 ? 0 : 0);
    ctx.fillStyle = ink(INK_MUTED);
    ctx.fillText(name, plot.left + doy * cw, plot.top + rh * years + SPACE[4]);
  });
  ctx.textBaseline = "alphabetic";

  if (hy < 0) return hideHover();
  const c = days[hy * 366 + hd];
  const date = new Date(Date.UTC(first + hy, 0, 1 + hd));
  if (date.getUTCFullYear() !== first + hy) return hideHover();
  let top = -1;
  for (let a = 0; a < n; a++) if (dayBy[(hy * 366 + hd) * n + a] > (top < 0 ? 0 : dayBy[(hy * 366 + hd) * n + top])) top = a;
  let yearTotal = 0;
  for (let d = 0; d < 366; d++) yearTotal += days[hy * 366 + d];
  const rows = [{ label: "Captures", value: c.toLocaleString(), kind: "rect", alpha: .9 }];
  if (top >= 0) rows.push({ label: "Busiest archive", value: archiveCode(list[top].name), kind: "rect", alpha: .5 });
  rows.push({ label: `In ${first + hy}`, value: yearTotal.toLocaleString(), kind: "rect", alpha: .25 });
  showChartPopover(pointer, prettyDate(date.getTime()), rows);
};

const gapText = hrs =>
  hrs < 24 ? `${Math.max(1, Math.round(hrs))} h`
  : hrs < 24 * 14 ? `${Math.round(hrs / 24)} d`
  : hrs < 24 * 60 ? `${Math.round(hrs / 168)} wk`
  : hrs < 8766 * 2 ? `${Math.round(hrs / 730)} mo`
  : `${Math.round(hrs / 8766)} yr`;
const gapAt = b => 10 ** ((b / GAP_BINS) * GAP_TOP);

const renderCadence = () => {
  const { ctx, plot, pointer } = prepareChart(cadenceCanvas, { axis: false, band: false, left: CHART_LEFT, top: OVERVIEW_H, bottom: SPACE[6] });
  if (!visible.length) return drawEmpty(ctx);
  const { list, n, gaps } = captureStats();
  const rows = [];
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let b = 0; b < GAP_BINS; b++) sum += gaps[i * GAP_BINS + b];
    if (sum >= 20) rows.push({ i, sum });
  }
  rows.sort((p, q) => q.sum - p.sum);
  const shown = rows.slice(0, 16);
  if (!shown.length) return drawEmpty(ctx);
  const step = Math.min(plot.height / shown.length, 90);
  const amp = Math.min(step * 1.7, step + 48);
  const bx = b => plot.left + ((b + .5) / GAP_BINS) * plot.width;
  const curves = shown.map(({ i, sum }) => {
    const raw = Array.from({ length: GAP_BINS }, (_, b) => gaps[i * GAP_BINS + b] / sum);
    const soft = raw.map((v, b) => (raw[Math.max(0, b - 1)] + 2 * v + raw[Math.min(GAP_BINS - 1, b + 1)]) / 4);
    const peak = Math.max(...soft) || 1;
    return { i, sum, raw, soft, peak };
  });
  let hover = -1;
  let hoverBin = -1;
  if (pointer && pointer.x >= plot.left && pointer.x <= plot.right) {
    const k = Math.floor((pointer.y - plot.top) / step);
    if (k >= 0 && k < shown.length) {
      hover = k;
      hoverBin = clamp(Math.floor(((pointer.x - plot.left) / plot.width) * GAP_BINS), 0, GAP_BINS - 1);
    }
  }
  const marks = [[1, "1 h"], [24, "1 d"], [168, "1 wk"], [730, "1 mo"], [8766, "1 yr"]];
  ctx.strokeStyle = ink(.08);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const [hrs] of marks) {
    const x = Math.round(plot.left + (Math.log10(hrs) / GAP_TOP) * plot.width) + .5;
    ctx.moveTo(x, plot.top);
    ctx.lineTo(x, plot.top + step * shown.length);
  }
  ctx.stroke();
  curves.forEach((curve, k) => {
    const base = plot.top + (k + 1) * step;
    const on = hover < 0 || hover === k;
    ctx.beginPath();
    ctx.moveTo(plot.left, base);
    curve.soft.forEach((v, b) => ctx.lineTo(bx(b), base - (v / curve.peak) * amp));
    ctx.lineTo(plot.right, base);
    ctx.closePath();
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.fillStyle = ink(on ? .14 : .04);
    ctx.fill();
    ctx.strokeStyle = ink(on ? (hover === k ? 1 : .6) : .2);
    ctx.stroke();
  });
  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "right";
  curves.forEach((curve, k) => {
    ctx.fillStyle = ink(hover === k ? 1 : hover < 0 ? INK_MUTED : .3);
    ctx.fillText(archiveCode(list[curve.i].name), plot.left - SPACE[2], plot.top + (k + 1) * step - 2);
  });
  ctx.textAlign = "center";
  ctx.fillStyle = ink(INK_MUTED);
  for (const [hrs, name] of marks) ctx.fillText(name, plot.left + (Math.log10(hrs) / GAP_TOP) * plot.width, plot.top + step * shown.length + SPACE[4]);
  ctx.textAlign = "left";

  if (hover < 0) return hideHover();
  const curve = curves[hover];
  let acc = 0;
  let median = 0;
  for (let b = 0; b < GAP_BINS; b++) {
    acc += curve.raw[b];
    if (acc >= .5) { median = b; break; }
  }
  showChartPopover(pointer, archiveLabel(list[curve.i].name), [
    { label: `${gapText(gapAt(hoverBin))} – ${gapText(gapAt(hoverBin + 1))}`, value: percent(curve.raw[hoverBin]), kind: "rect", alpha: .9 },
    { label: "Usual wait", value: gapText(gapAt(median + .5)), kind: "rect", alpha: .5 },
    { label: "Revisits", value: curve.sum.toLocaleString(), kind: "rect", alpha: .25 },
  ]);
};

const loomData = () =>
  cached("loom", () => {
    const { list } = archiveMonths();
    const index = new Map(list.map((row, i) => [row.name, i]));
    const n = list.length;
    const nodes = list.map((_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return { x: Math.cos(a) * .9, y: Math.sin(a) * .9, a };
    });
    const pts = [];
    const held = new Uint32Array(n);
    const only = new Uint32Array(n);
    let maxCaptures = 1;
    for (const host of visible) {
      const weight = new Map();
      for (const seg of chartSegments(host)) {
        const i = index.get(seg.archive || host.archive || "Archive");
        if (i == null) continue;
        weight.set(i, (weight.get(i) || 0) + Math.sqrt(Math.max(1, seg.captures || seg.mEnd - seg.mStart || 1)));
      }
      if (!weight.size) continue;
      const ids = [...weight.keys()];
      const total = ids.reduce((sum, i) => sum + weight.get(i), 0);
      const u1 = hashUnit(host.key, 11);
      const u2 = hashUnit(host.key, 12);
      const u3 = hashUnit(host.key, 13);
      let x = 0;
      let y = 0;
      for (const i of ids) {
        x += (nodes[i].x * weight.get(i)) / total;
        y += (nodes[i].y * weight.get(i)) / total;
      }
      if (ids.length === 1) {
        const { a } = nodes[ids[0]];
        const rho = .9 * (.22 + .74 * u1 ** .55);
        const side = (u2 + u3 - 1) * .3 * (1.1 - rho);
        x = Math.cos(a) * rho - Math.sin(a) * side;
        y = Math.sin(a) * rho + Math.cos(a) * side;
        only[ids[0]]++;
      } else {
        x += (u2 - .5) * .05;
        y += (u3 - .5) * .05;
      }
      for (const i of ids) held[i]++;
      maxCaptures = Math.max(maxCaptures, total);
      pts.push({ host, x, y, ids, weight, total, live: !!host.live });
    }
    return { list, n, nodes, pts, held, only, maxCaptures, maxHeld: Math.max(1, ...held) };
  });

const renderLoom = () => {
  chartHit = null;
  const { ctx, plot, pointer } = prepareChart(loomCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { list, n, nodes, pts, held, only, maxCaptures, maxHeld } = loomData();
  if (n < 2 || !pts.length) return drawEmpty(ctx, NEEDS_TWO);
  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const R = Math.min(plot.width, plot.height) / 2 - 34;
  const px = p => cx + p.x * R;
  const py = p => cy + p.y * R;

  let hoverPt = null;
  let hoverNode = -1;
  if (pointer) {
    let best = 9;
    for (const p of pts) {
      const d = Math.hypot(pointer.x - px(p), pointer.y - py(p));
      if (d < best) [best, hoverPt] = [d, p];
    }
    if (!hoverPt) {
      best = 18;
      nodes.forEach((node, i) => {
        const d = Math.hypot(pointer.x - px(node), pointer.y - py(node));
        if (d < best) [best, hoverNode] = [d, i];
      });
    }
  }
  const focus = hoverPt ? new Set(hoverPt.ids) : hoverNode >= 0 ? new Set([hoverNode]) : null;

  const thread = (p, i) => {
    const ax = cx + nodes[i].x * R;
    const ay = cy + nodes[i].y * R;
    const bx = px(p);
    const by = py(p);
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo((bx + ax) / 2 * .62 + cx * .38, (by + ay) / 2 * .62 + cy * .38, ax, ay);
  };
  ctx.lineCap = "round";
  ctx.lineWidth = LINE;
  ctx.strokeStyle = ink(focus ? .008 : .02);
  ctx.beginPath();
  for (const p of pts) if (p.ids.length > 1) for (const i of p.ids) thread(p, i);
  ctx.stroke();
  if (focus) {
    ctx.strokeStyle = ink(hoverPt ? .9 : .16);
    ctx.lineWidth = hoverPt ? 1.5 : .7;
    ctx.beginPath();
    if (hoverPt) for (const i of hoverPt.ids) thread(hoverPt, i);
    else for (const p of pts) if (p.ids.length > 1 && p.ids.includes(hoverNode)) for (const i of p.ids) thread(p, i);
    ctx.stroke();
  }
  ctx.lineWidth = 1;

  const drawCaptures = (live, alpha, select) => {
    ctx.fillStyle = solid(alpha);
    ctx.beginPath();
    for (const p of pts) {
      if (p.live !== live || !select(p)) continue;
      const r = .9 + 1.5 * Math.sqrt(p.total / maxCaptures);
      const x = px(p);
      ctx.moveTo(x + r, py(p));
      squarePath(ctx, x, py(p), r);
    }
    ctx.fill();
  };
  const lit = hoverNode >= 0 ? p => p.ids.includes(hoverNode) : () => true;
  const dim = hoverNode >= 0 ? p => !p.ids.includes(hoverNode) : () => false;
  drawCaptures(false, hoverNode >= 0 ? .04 : .22, dim);
  drawCaptures(true, hoverNode >= 0 ? .06 : .5, dim);
  drawCaptures(false, hoverNode >= 0 ? .5 : .22, lit);
  drawCaptures(true, hoverNode >= 0 ? .9 : .5, lit);
  if (hoverPt) {
    ctx.fillStyle = solid(1);
    ctx.beginPath();
    squarePath(ctx, px(hoverPt), py(hoverPt), 3.5);
    ctx.fill();
  }

  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "middle";
  nodes.forEach((node, i) => {
    const x = cx + node.x * R;
    const y = cy + node.y * R;
    const on = !focus || focus.has(i);
    const r = 3 + 6 * Math.sqrt(held[i] / maxHeld);
    ctx.fillStyle = solid(on ? .92 : .2);
    ctx.beginPath();
    squarePath(ctx, x, y, r);
    ctx.fill();
    const lx = cx + Math.cos(node.a) * (R * .9 + r + 12) + (Math.cos(node.a) > .2 ? 4 : Math.cos(node.a) < -.2 ? -4 : 0);
    const ly = cy + Math.sin(node.a) * (R * .9 + r + 12);
    ctx.textAlign = Math.cos(node.a) > .2 ? "left" : Math.cos(node.a) < -.2 ? "right" : "center";
    ctx.fillStyle = ink(on ? (i === hoverNode || (hoverPt && focus.has(i)) ? 1 : INK_MUTED) : .25);
    ctx.fillText(archiveCode(list[i].name), lx, ly);
  });
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  chartHit = hoverPt ? hoverPt.host : null;
  loomCanvas.style.cursor = chartHit ? "pointer" : "";
  if (hoverPt) {
    const p = hoverPt;
    const top = [...p.weight].sort((a, b) => b[1] - a[1])[0];
    return showChartPopover(pointer, shownUrl(p.host.host), [
      { label: "Archives", value: p.ids.length.toLocaleString(), kind: "rect", alpha: .9 },
      { label: `Most kept · ${archiveCode(list[top[0]].name)}`, value: top[1].toLocaleString(), kind: "rect", alpha: .5 },
      { label: p.live ? "Still live" : "Went dark", value: p.live ? "Live" : prettyDate(p.host.lastMs), kind: "rect", alpha: p.live ? .9 : .25 },
    ]);
  }
  if (hoverNode >= 0)
    return showChartPopover(pointer, archiveLabel(list[hoverNode].name), [
      { label: "URLs held", value: held[hoverNode].toLocaleString(), kind: "rect", alpha: .9 },
      { label: "Only here", value: only[hoverNode].toLocaleString(), kind: "rect", alpha: .5 },
      { label: "Shared", value: (held[hoverNode] - only[hoverNode]).toLocaleString(), kind: "rect", alpha: .25 },
    ]);
  hideHover();
};

const familyData = () =>
  cached("family", () => {
    const base = siteBase;
    const baseLabels = base ? base.split(".").length : 0;
    const root = { name: base || "web", depth: 0, children: new Map(), hosts: [], parent: null };
    let count = 1;
    for (const host of visible) {
      let labels = splitURL(host.host).hostname.split(".").filter(Boolean).reverse();
      if (baseLabels && labels.length >= baseLabels) labels = labels.slice(baseLabels);
      let node = root;
      for (const label of labels) {
        let child = node.children.get(label);
        if (!child) {
          child = { name: label, depth: node.depth + 1, children: new Map(), hosts: [], parent: node };
          node.children.set(label, child);
          count++;
        }
        node = child;
      }
      node.hosts.push(host);
    }
    const nodes = [];
    let maxDepth = 1;
    const weigh = node => {
      node.leaves = Math.max(1, node.hosts.length);
      node.live = node.hosts.filter(h => h.live).length;
      node.captures = node.hosts.reduce((sum, h) => sum + (h.captures || 0), 0);
      node.size = node.hosts.length;
      let sum = 0;
      for (const child of node.children.values()) {
        weigh(child);
        sum += child.leaves;
        node.live += child.live;
        node.captures += child.captures;
        node.size += child.size;
      }
      node.leaves = Math.max(node.leaves, sum + node.hosts.length);
      maxDepth = Math.max(maxDepth, node.depth);
    };
    weigh(root);
    const place = (node, from, to) => {
      node.a = (from + to) / 2;
      node.tin = nodes.length;
      nodes.push(node);
      let at = from;
      const kids = [...node.children.values()].sort((p, q) => q.leaves - p.leaves);
      const span = to - from;
      const total = kids.reduce((sum, k) => sum + k.leaves, 0) + node.hosts.length;
      at += (span * node.hosts.length) / (2 * Math.max(1, total));
      for (const kid of kids) {
        const share = (span * kid.leaves) / Math.max(1, total);
        place(kid, at, at + share);
        at += share;
      }
      node.tout = nodes.length;
    };
    place(root, -Math.PI / 2, (Math.PI * 3) / 2);
    const depths = nodes.filter(node => node.hosts.length).map(node => node.depth).sort((p, q) => p - q);
    const reach = Math.max(2, depths[Math.floor(depths.length * .97)] || 2);
    for (const node of nodes)
      node.r = node.depth ? (node.depth <= reach ? .2 + .7 * (node.depth / reach) ** .8 : .9 + .05 * Math.min(3, node.depth - reach)) : 0;
    const maxCaptures = Math.max(1, ...nodes.map(node => node.captures));
    return { root, nodes, count, maxDepth, maxCaptures, maxSize: Math.max(1, root.size) };
  });

const renderFamily = () => {
  chartHit = null;
  const { ctx, plot, pointer } = prepareChart(familyCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { root, nodes, maxCaptures, maxSize } = familyData();
  if (nodes.length < 2) return drawEmpty(ctx);
  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const R = Math.min(plot.width, plot.height) / 2 - 24;
  const X = (node, r = node.r) => cx + Math.cos(node.a) * r * R;
  const Y = (node, r = node.r) => cy + Math.sin(node.a) * r * R;

  let hover = null;
  if (pointer) {
    let best = 9;
    for (const node of nodes) {
      if (!node.depth) continue;
      const d = Math.hypot(pointer.x - X(node), pointer.y - Y(node));
      if (d < best) [best, hover] = [d, node];
    }
  }
  const kin = node =>
    !hover || node === hover || (node.tin >= hover.tin && node.tin < hover.tout) || (hover.tin >= node.tin && hover.tin < node.tout);
  const line = node => {
    const parent = node.parent;
    const mid = (parent.r + node.r) / 2;
    ctx.moveTo(X(parent), Y(parent));
    ctx.bezierCurveTo(cx + Math.cos(parent.a) * mid * R, cy + Math.sin(parent.a) * mid * R, cx + Math.cos(node.a) * mid * R, cy + Math.sin(node.a) * mid * R, X(node), Y(node));
  };

  ctx.lineCap = "round";
  const tiers = [0, .002, .02, Infinity];
  for (let t = 0; t < 3; t++) {
    ctx.lineWidth = .5 + t * .7;
    ctx.strokeStyle = ink(hover ? .03 : .1 + t * .06);
    ctx.beginPath();
    for (const node of nodes) {
      const share = node.size / maxSize;
      if (node.parent && share >= tiers[t] && share < tiers[t + 1]) line(node);
    }
    ctx.stroke();
  }
  if (hover) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = ink(.45);
    ctx.beginPath();
    for (const node of nodes) if (node.parent && kin(node)) line(node);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = ink(1);
    ctx.beginPath();
    for (let node = hover; node.parent; node = node.parent) line(node);
    ctx.stroke();
  }
  ctx.lineWidth = 1;

  const squares = (live, alpha, pick) => {
    ctx.fillStyle = solid(alpha);
    ctx.beginPath();
    for (const node of nodes) {
      if (!node.depth || !node.hosts.length || !pick(node)) continue;
      const alive = node.hosts.some(h => h.live);
      if (alive !== live) continue;
      const r = .9 + 2 * Math.sqrt(node.captures / maxCaptures);
      ctx.moveTo(X(node) + r, Y(node));
      squarePath(ctx, X(node), Y(node), r);
    }
    ctx.fill();
  };
  squares(false, hover ? .06 : .28, node => !kin(node));
  squares(true, hover ? .1 : .7, node => !kin(node));
  squares(false, .3, kin);
  squares(true, .85, kin);
  ctx.fillStyle = solid(1);
  ctx.beginPath();
  squarePath(ctx, cx, cy, 4);
  ctx.fill();
  if (hover) {
    ctx.beginPath();
    squarePath(ctx, X(hover), Y(hover), 4);
    ctx.fill();
  }

  const first = hover?.hosts[0];
  chartHit = first || null;
  familyCanvas.style.cursor = chartHit ? "pointer" : "";
  if (!hover) return hideHover();
  const trail = [];
  for (let node = hover; node.parent; node = node.parent) trail.push(node.name);
  const name = `${trail.join(".")}${root.name === "web" ? "" : `.${root.name}`}`;
  showChartPopover(pointer, name, [
    { label: "Descended", value: (hover.size - hover.hosts.length).toLocaleString(), kind: "rect", alpha: .9 },
    { label: "Generation", value: hover.depth.toLocaleString(), kind: "rect", alpha: .5 },
    { label: "Still live", value: hover.live.toLocaleString(), kind: "rect", alpha: .25 },
  ]);
};

const relayData = () =>
  cached("relay", () => {
    const { list } = archiveMonths();
    const index = new Map(list.map((row, i) => [row.name, i]));
    const n = list.length;
    const held = new Uint32Array(n);
    const flow = new Map();
    for (const host of visible) {
      const firsts = new Map();
      for (const seg of chartSegments(host)) {
        const a = index.get(seg.archive || host.archive || "Archive");
        if (a == null) continue;
        if (!firsts.has(a) || firsts.get(a) > seg.firstMs) firsts.set(a, seg.firstMs);
      }
      for (const a of firsts.keys()) held[a]++;
      if (firsts.size < 2) continue;
      const order = [...firsts].sort((p, q) => p[1] - q[1] || p[0] - q[0]).map(entry => entry[0]);
      for (let k = 0; k + 1 < order.length; k++) {
        const key = order[k] * n + order[k + 1];
        flow.set(key, (flow.get(key) || 0) + 1);
      }
    }
    const edges = [...flow]
      .map(([key, c]) => ({ a: Math.floor(key / n), b: key % n, c }))
      .sort((p, q) => q.c - p.c)
      .slice(0, 70);
    const maxFlow = Math.max(1, ...edges.map(edge => edge.c));
    const maxHeld = Math.max(1, ...held);

    const eras = TOP_ERAS.filter(era => era.endMs > fullStart && era.startMs < fullEnd);
    const eraOf = ms => {
      const i = eras.findIndex(era => ms >= era.startMs && ms < era.endMs);
      return i < 0 ? (ms < eras[0].startMs ? 0 : eras.length - 1) : i;
    };
    const group = list.map(row => (eras.length ? eraOf(row.first) : 0));
    const used = [...new Set(group)].sort((p, q) => p - q);
    const anchor = new Map(
      used.map((g, k) => {
        const a = (k / used.length) * Math.PI * 2 - Math.PI / 2;
        return [g, [Math.cos(a) * .55, Math.sin(a) * .55]];
      })
    );

    const hash = (i, s) => Math.sin(i * 127.1 + s * 311.7) * 43758.5453 % 1;
    const pos = list.map((_, i) => {
      const [ax, ay] = anchor.get(group[i]);
      return [ax + hash(i, 1) * .18, ay + hash(i, 2) * .18];
    });
    for (let step = 0; step < 320; step++) {
      const force = pos.map(() => [0, 0]);
      for (let i = 0; i < n; i++)
        for (let k = i + 1; k < n; k++) {
          const dx = pos[i][0] - pos[k][0];
          const dy = pos[i][1] - pos[k][1];
          const d2 = Math.max(.0025, dx * dx + dy * dy);
          const push = .0006 / d2;
          const d = Math.sqrt(d2);
          force[i][0] += (dx / d) * push;
          force[i][1] += (dy / d) * push;
          force[k][0] -= (dx / d) * push;
          force[k][1] -= (dy / d) * push;
        }
      for (const edge of edges) {
        const dx = pos[edge.b][0] - pos[edge.a][0];
        const dy = pos[edge.b][1] - pos[edge.a][1];
        const pull = .02 * Math.sqrt(edge.c / maxFlow);
        force[edge.a][0] += dx * pull;
        force[edge.a][1] += dy * pull;
        force[edge.b][0] -= dx * pull;
        force[edge.b][1] -= dy * pull;
      }
      for (let i = 0; i < n; i++) {
        const [ax, ay] = anchor.get(group[i]);
        force[i][0] += (ax - pos[i][0]) * .16;
        force[i][1] += (ay - pos[i][1]) * .16;
        pos[i][0] += force[i][0] * 4;
        pos[i][1] += force[i][1] * 4;
        const out = Math.hypot(pos[i][0], pos[i][1]);
        if (out > .88) {
          pos[i][0] *= .88 / out;
          pos[i][1] *= .88 / out;
        }
      }
    }
    const span = axis => {
      const values = pos.map(p => p[axis]);
      const lo = Math.min(...values);
      const hi = Math.max(...values);
      for (const p of pos) p[axis] = ((p[axis] - lo) / Math.max(1e-6, hi - lo)) * 2 - 1;
    };
    span(0);
    span(1);
    return { list, n, held, edges, maxFlow, maxHeld, pos, group, used };
  });

let relayFrame = 0;
let relayShown = "";
const relayTick = () => {
  relayFrame = 0;
  if (viewMode === "relay" && !document.hidden) ALT_VIEWS[viewMode].render();
};

const renderRelay = () => {
  const { ctx, plot, pointer } = prepareChart(relayCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { list, n, held, edges, maxFlow, maxHeld, pos, group, used } = relayData();
  if (!n || !edges.length) return drawEmpty(ctx, NEEDS_TWO);
  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const rx = plot.width / 2 - 56;
  const ry = plot.height / 2 - 36;
  const at = i => [cx + pos[i][0] * rx, cy + pos[i][1] * ry];
  const radius = i => 3 + 8 * Math.sqrt(held[i] / maxHeld);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const time = still ? 0 : performance.now() / 1000;

  let hover = -1;
  if (pointer) {
    let best = Infinity;
    for (let i = 0; i < n; i++) {
      const [x, y] = at(i);
      const d = Math.hypot(pointer.x - x, pointer.y - y) - radius(i);
      if (d < 10 && d < best) [best, hover] = [d, i];
    }
  }

  ctx.font = CHART_FONT_SM;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.lineCap = "round";
  const curve = edge => {
    const [ax, ay] = at(edge.a);
    const [bx, by] = at(edge.b);
    const len = Math.hypot(bx - ax, by - ay) || 1;
    return { ax, ay, bx, by, qx: (ax + bx) / 2 - ((by - ay) / len) * len * .2, qy: (ay + by) / 2 + ((bx - ax) / len) * len * .2 };
  };
  const shapes = edges.map(curve);
  edges.forEach((edge, e) => {
    const s = shapes[e];
    const lit = hover < 0 || edge.a === hover || edge.b === hover;
    const k = Math.sqrt(edge.c / maxFlow);
    ctx.lineWidth = .6 + 4.4 * k;
    ctx.strokeStyle = ink(lit ? (hover < 0 ? .08 + .22 * k : .2 + .5 * k) : .025);
    ctx.beginPath();
    ctx.moveTo(s.ax, s.ay);
    ctx.quadraticCurveTo(s.qx, s.qy, s.bx, s.by);
    ctx.stroke();
  });
  edges.forEach((edge, e) => {
    if (hover >= 0 && edge.a !== hover && edge.b !== hover) return;
    const s = shapes[e];
    const k = Math.sqrt(edge.c / maxFlow);
    const count = 1 + Math.round(5 * k);
    ctx.fillStyle = solid(hover < 0 ? .55 : .9);
    for (let p = 0; p < count; p++) {
      const t = (time * (.12 + .1 * k) + p / count + edge.a * .137) % 1;
      const u = 1 - t;
      ctx.beginPath();
      squarePath(ctx, u * u * s.ax + 2 * u * t * s.qx + t * t * s.bx, u * u * s.ay + 2 * u * t * s.qy + t * t * s.by, 1.2 + 1.2 * k);
      ctx.fill();
    }
  });
  ctx.lineWidth = 1;

  const tones = Math.max(1, used.length - 1);
  for (let i = 0; i < n; i++) {
    const [x, y] = at(i);
    const r = radius(i);
    const near = hover < 0 || i === hover || edges.some(edge => (edge.a === hover && edge.b === i) || (edge.b === hover && edge.a === i));
    ctx.fillStyle = solid((.3 + .6 * (used.indexOf(group[i]) / tones)) * (near ? 1 : .25));
    ctx.beginPath();
    squarePath(ctx, x, y, r);
    ctx.fill();
    ctx.fillStyle = ink(i === hover ? 1 : near ? INK_MUTED : .25);
    ctx.fillText(archiveCode(list[i].name), x, y + r + 10);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  if (!still && !relayFrame) relayFrame = requestAnimationFrame(relayTick);

  if (hover < 0) {
    if (relayShown) hideHover();
    relayShown = "";
    return;
  }
  const key = `${hover}:${pointer.clientX | 0}:${pointer.clientY | 0}`;
  if (key === relayShown) return;
  relayShown = key;
  let out = 0;
  let into = 0;
  let top = null;
  for (const edge of edges) {
    if (edge.a === hover) out += edge.c;
    if (edge.b === hover) into += edge.c;
    if ((edge.a === hover || edge.b === hover) && (!top || edge.c > top.c)) top = edge;
  }
  const rows = [
    { label: "Kept first", value: out.toLocaleString(), kind: "rect", alpha: .9 },
    { label: "Took on", value: into.toLocaleString(), kind: "rect", alpha: .5 },
  ];
  if (top) rows.push({ label: `Busiest path · ${archiveCode(list[top.a === hover ? top.b : top.a].name)}`, value: top.c.toLocaleString(), kind: "rect", alpha: .25 });
  showChartPopover(pointer, archiveLabel(list[hover].name), rows);
};

const arcData = () =>
  cached("arcs", () => {
    const { list } = archiveMonths();
    const index = new Map(list.map((row, i) => [row.name, i]));
    const n = list.length;
    const held = new Uint32Array(n);
    const only = new Uint32Array(n);
    const pairs = new Map();
    for (const host of visible) {
      const ids = [...new Set(chartSegments(host).map(seg => index.get(seg.archive || host.archive)).filter(i => i != null))];
      for (const i of ids) held[i]++;
      if (ids.length === 1) only[ids[0]]++;
      for (let x = 0; x < ids.length; x++)
        for (let y = x + 1; y < ids.length; y++) {
          const a = Math.min(ids[x], ids[y]);
          const b = Math.max(ids[x], ids[y]);
          pairs.set(a * n + b, (pairs.get(a * n + b) || 0) + 1);
        }
    }
    const arcs = [...pairs].map(([key, c]) => ({ a: Math.floor(key / n), b: key % n, c })).sort((p, q) => p.c - q.c);
    return { list, held, only, arcs, maxArc: Math.max(1, ...arcs.map(arc => arc.c)), maxHeld: Math.max(1, ...held) };
  });

const renderArcs = () => {
  const { ctx, plot, pointer } = prepareChart(arcsCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { list, held, only, arcs, maxArc, maxHeld } = arcData();
  const n = list.length;
  if (n < 2) return drawEmpty(ctx, NEEDS_TWO);
  const cx = plot.left + plot.width / 2;
  const cy = plot.top + plot.height / 2;
  const R = Math.min(plot.width, plot.height) / 2 - 36;
  const at = (i, r = R) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, a];
  };
  let hover = -1;
  if (pointer && Math.hypot(pointer.x - cx, pointer.y - cy) > R * .55) {
    let best = 26;
    for (let i = 0; i < n; i++) {
      const [x, y] = at(i);
      const d = Math.hypot(pointer.x - x, pointer.y - y);
      if (d < best) [best, hover] = [d, i];
    }
  }

  ctx.lineCap = "round";
  for (const arc of arcs) {
    const [ax, ay] = at(arc.a);
    const [bx, by] = at(arc.b);
    const lit = hover < 0 || arc.a === hover || arc.b === hover;
    const k = Math.sqrt(arc.c / maxArc);
    ctx.lineWidth = .6 + 6 * k;
    ctx.strokeStyle = ink(lit ? (hover < 0 ? .1 + .3 * k : .25 + .55 * k) : .03);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(cx + ((ax + bx) / 2 - cx) * .2, cy + ((ay + by) / 2 - cy) * .2, bx, by);
    ctx.stroke();
  }
  ctx.lineWidth = 1;

  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "middle";
  for (let i = 0; i < n; i++) {
    const [x, y, a] = at(i);
    const r = 2.5 + 5 * Math.sqrt(held[i] / maxHeld);
    ctx.fillStyle = solid(hover < 0 || i === hover ? .9 : .25);
    ctx.beginPath();
    squarePath(ctx, x, y, r);
    ctx.fill();
    const [lx, ly] = at(i, R + r + 12);
    const code = archiveCode(list[i].name);
    ctx.textAlign = Math.cos(a) > .2 ? "left" : Math.cos(a) < -.2 ? "right" : "center";
    ctx.fillStyle = ink(i === hover ? 1 : hover < 0 ? INK_MUTED : .3);
    ctx.fillText(code, lx + (Math.cos(a) > .2 ? 4 : Math.cos(a) < -.2 ? -4 : 0), ly);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  if (hover < 0) return hideHover();
  const mate = new Map();
  for (const arc of arcs) {
    if (arc.a === hover) mate.set(arc.b, arc.c);
    if (arc.b === hover) mate.set(arc.a, arc.c);
  }
  const best = [...mate].sort((p, q) => q[1] - p[1])[0];
  const rows = [
    { label: "URLs held", value: held[hover].toLocaleString(), kind: "rect", alpha: .6 },
    { label: "Only here", value: only[hover].toLocaleString(), kind: "rect", alpha: 1 },
  ];
  if (best) rows.push({ label: `Most shared · ${archiveCode(list[best[0]].name)}`, value: best[1].toLocaleString(), kind: "rect", alpha: .3 });
  showChartPopover(pointer, archiveLabel(list[hover].name), rows);
};

const riverData = () =>
  cached("river", () => {
    const eras = TOP_ERAS.filter(era => era.endMs > fullStart && era.startMs < fullEnd);
    const K = eras.length;
    const eraOf = ms => {
      const i = eras.findIndex(era => ms >= era.startMs && ms < era.endMs);
      return i < 0 ? (ms < eras[0].startMs ? 0 : K - 1) : i;
    };
    const flow = Array.from({ length: K }, () => new Uint32Array(K + 1));
    for (const host of visible) flow[eraOf(host.firstMs)][host.live ? K : eraOf(host.lastMs)]++;
    const born = flow.map(row => row.reduce((a, b) => a + b, 0));
    const ended = Array.from({ length: K + 1 }, (_, j) => flow.reduce((sum, row) => sum + row[j], 0));
    return { eras, K, flow, born, ended };
  });

const renderRiver = () => {
  const { ctx, plot, pointer } = prepareChart(riverCanvas, { axis: false, band: false, left: CHART_GUTTER });
  if (!visible.length) return drawEmpty(ctx);
  const { eras, K, flow, born, ended } = riverData();
  if (!K) return drawEmpty(ctx);
  const barW = 12;
  const gap = 12;
  const total = born.reduce((a, b) => a + b, 0) || 1;
  const gaps = Math.max(born.length, ended.length) - 1;
  const scale = (plot.height - gap * gaps) / total;
  const xl = plot.left + plot.width * .26;
  const xr = plot.left + plot.width * .74 - barW;
  const top = plot.top;

  const left = [];
  let y = top;
  born.forEach((count, i) => (left.push(y), (y += count * scale + gap)));
  const right = [];
  y = top;
  ended.forEach((count, j) => (right.push(y), (y += count * scale + gap)));
  const ribbons = [];
  const rightFill = right.slice();
  for (let i = 0; i < K; i++) {
    let ly = left[i];
    for (let j = i; j <= K; j++) {
      const c = flow[i][j];
      if (!c) continue;
      const t = c * scale;
      ribbons.push({ i, j, c, ly, ry: rightFill[j], t });
      ly += t;
      rightFill[j] += t;
    }
  }
  const mid = (xl + barW + xr) / 2;
  const edge = (t, a, b) => a + (b - a) * (3 * t * t - 2 * t * t * t);
  let hoverRibbon = null;
  let hoverBar = null;
  if (pointer) {
    if (pointer.x >= xl + barW && pointer.x <= xr) {
      const t = (pointer.x - (xl + barW)) / (xr - xl - barW);
      hoverRibbon = ribbons.find(r => {
        const y0 = edge(t, r.ly, r.ry);
        return pointer.y >= y0 && pointer.y <= y0 + r.t;
      });
    } else if (pointer.x >= xl - 6 && pointer.x <= xl + barW + 6)
      born.forEach((count, i) => pointer.y >= left[i] && pointer.y <= left[i] + count * scale && (hoverBar = { side: 0, i }));
    else if (pointer.x >= xr - 6 && pointer.x <= xr + barW + 6)
      ended.forEach((count, j) => pointer.y >= right[j] && pointer.y <= right[j] + count * scale && (hoverBar = { side: 1, i: j }));
  }
  const related = r => !hoverBar || (hoverBar.side === 0 ? r.i === hoverBar.i : r.j === hoverBar.i);
  for (const r of ribbons) {
    const lit = hoverRibbon ? r === hoverRibbon : related(r);
    ctx.fillStyle = ink(hoverRibbon || hoverBar ? (lit ? .4 : .04) : r.j === K ? .2 : .1);
    ctx.beginPath();
    ctx.moveTo(xl + barW, r.ly);
    ctx.bezierCurveTo(mid, r.ly, mid, r.ry, xr, r.ry);
    ctx.lineTo(xr, r.ry + r.t);
    ctx.bezierCurveTo(mid, r.ry + r.t, mid, r.ly + r.t, xl + barW, r.ly + r.t);
    ctx.closePath();
    ctx.fill();
  }

  ctx.font = CHART_FONT_SM;
  ctx.textBaseline = "middle";
  const names = [...eras.map(era => era.label), "Still live"];
  born.forEach((count, i) => {
    const h = Math.max(1, count * scale);
    const on = !hoverBar || (hoverBar.side === 0 && hoverBar.i === i);
    ctx.fillStyle = ink(on ? .9 : .25);
    ctx.fillRect(xl, left[i], barW, h);
    ctx.textAlign = "right";
    ctx.fillStyle = ink(on ? 1 : .3);
    ctx.fillText(names[i], xl - SPACE[3], left[i] + h / 2);
  });
  ended.forEach((count, j) => {
    if (!count) return;
    const h = Math.max(1, count * scale);
    const on = !hoverBar || (hoverBar.side === 1 && hoverBar.i === j);
    ctx.fillStyle = ink(on ? (j === K ? .45 : .9) : .25);
    ctx.fillRect(xr, right[j], barW, h);
    ctx.textAlign = "left";
    ctx.fillStyle = ink(on ? 1 : .3);
    ctx.fillText(names[j], xr + barW + SPACE[3], right[j] + h / 2);
  });
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  if (hoverRibbon) {
    const r = hoverRibbon;
    return showChartPopover(pointer, `${names[r.i]} → ${r.j === K ? "Still live" : names[r.j]}`, [
      { label: "URLs", value: r.c.toLocaleString(), kind: "rect", alpha: .6 },
      { label: `Of ${names[r.i]}`, value: percent(r.c / born[r.i]), kind: "rect", alpha: .35 },
      { label: r.j === K ? "Of those live" : `Of ${names[r.j]} ends`, value: percent(r.c / ended[r.j]), kind: "rect", alpha: .2 },
    ]);
  }
  if (hoverBar) {
    const { side, i } = hoverBar;
    const rows = side === 0
      ? [
          { label: "First captured", value: born[i].toLocaleString(), kind: "rect", alpha: .6 },
          { label: "Still live", value: flow[i][K].toLocaleString(), kind: "rect", alpha: .35 },
          { label: "Went dark in this era", value: flow[i][i].toLocaleString(), kind: "rect", alpha: .2 },
        ]
      : [{ label: i === K ? "Live today" : "Went dark", value: ended[i].toLocaleString(), kind: "rect", alpha: .6 }];
    return showChartPopover(pointer, names[i], rows);
  }
  hideHover();
};

for (const canvas of [
  growthCanvas,
  survivalCanvas,
  spiralCanvas,
  archiveHeatCanvas,
  coreCanvas,
  skyCanvas,
  orbitCanvas,
  arcsCanvas,
  riverCanvas,
  dialCanvas,
  quiltCanvas,
  cadenceCanvas,
  relayCanvas,
  loomCanvas,
  familyCanvas,
]) {
  canvas.addEventListener("pointermove", trackChartPointer);
  canvas.addEventListener(
    "wheel",
    e => {
      if (!chartZoomable()) return;
      e.preventDefault();
      const sign = VERTICAL[viewMode];
      const rect = canvas.getBoundingClientRect();
      if (RADIAL.has(viewMode)) {
        if (e.ctrlKey || e.metaKey) {
          const px = e.clientX - rect.left - (chartPlot.left + chartPlot.width / 2);
          const py = e.clientY - rect.top - (chartPlot.top + chartPlot.height / 2);
          return radialZoom(chartZoom * Math.exp(-e.deltaY * .01), px, py);
        }
        return panRadial(-e.deltaX, -e.deltaY);
      }
      if (e.ctrlKey || e.metaKey) {
        const anchor = sign
          ? clamp((e.clientY - rect.top - chartPlot.top) / chartPlot.height, 0, 1)
          : clamp((e.clientX - rect.left - chartPlot.left) / chartPlot.width, 0, 1);
        return setChartZoom(chartZoom * Math.exp(-e.deltaY * .01), sign === -1 ? 1 - anchor : anchor);
      }
      if (sign) return panChart((sign * e.deltaY) / chartPlot.height);
      panChart((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / chartPlot.width);
    },
    { passive: false }
  );
  canvas.addEventListener("pointerdown", e => {
    if (!chartZoomable() || e.button) return;
    chartDrag = { x: e.clientX, y: e.clientY, moved: 0 };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e => {
    if (!chartDrag) return;
    const dx = e.clientX - chartDrag.x;
    const dy = e.clientY - chartDrag.y;
    chartDrag.x = e.clientX;
    chartDrag.y = e.clientY;
    chartDrag.moved += Math.abs(dx) + Math.abs(dy);
    if (chartDrag.moved > 4) canvas.style.cursor = "grabbing";
    if (RADIAL.has(viewMode)) return panRadial(dx, dy);
    panChart(viewMode in VERTICAL ? (-VERTICAL[viewMode] * dy) / chartPlot.height : -dx / chartPlot.width);
  });
  canvas.addEventListener("pointerup", () => {
    if (chartDrag?.moved > 4) chartSuppressClick = true;
    chartDrag = null;
  });
  canvas.addEventListener("click", () => {
    if (chartSuppressClick) return void (chartSuppressClick = false);
    if (chartHit && (canvas === skyCanvas || canvas === loomCanvas || canvas === familyCanvas)) openViewer(chartHit);
  });
  canvas.addEventListener("pointerleave", () => {
    if (chartPointer?.canvas !== canvas) return;
    chartPointer = null;
    renderActiveView();
  });
}

/* ------------------- Tooltips ------------------- */

const tip = document.createElement("div");
tip.className = "tip";
tip.setAttribute("role", "tooltip");
tip.popover = "manual";
tip.hidden = true;
document.body.appendChild(tip);

let tipTimer = 0;
let tipFor = null;

const adoptTitle = el => {
  if (el.tagName === "IFRAME") return;
  const text = el.getAttribute("title");
  el.removeAttribute("title");
  if (text && !el.hasAttribute("aria-label") && !el.textContent.trim())
    el.setAttribute("aria-label", text.split(" · ")[0]);
  if (text) el.dataset.tip = text;
  else delete el.dataset.tip;
};

const hideTip = () => {
  clearTimeout(tipTimer);
  if (tip.matches(":popover-open")) tip.hidePopover();
  tip.hidden = true;
  tipFor = null;
};

const showTip = el => {
  if (el.getAttribute("aria-expanded") === "true") return;
  tip.textContent = el.dataset.tip.replace(/\.$/, "");
  tip.hidden = false;
  tip.showPopover();
  const r = el.getBoundingClientRect();
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  const below = r.bottom + 8 + h < innerHeight;
  tip.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
  tip.style.top = `${below ? r.bottom + 8 : r.top - h - 8}px`;
};

document.addEventListener("mouseover", e => {
  const el = e.target.closest?.("[data-tip]");
  if (!el || el === tipFor) return;
  hideTip();
  if (!el.dataset.tip) return;
  tipFor = el;
  tipTimer = setTimeout(() => {
    if (tipFor === el && el.isConnected) showTip(el);
  }, 450);
});

document.addEventListener("mouseout", e => {
  if (tipFor && !tipFor.contains(e.relatedTarget)) hideTip();
});

for (const type of ["mousedown", "keydown", "scroll", "blur"])
  window.addEventListener(type, hideTip, true);

for (const el of document.querySelectorAll("[title]")) adoptTitle(el);

new MutationObserver(records => {
  for (const record of records) {
    const el = record.target;
    if (record.type === "attributes" && el.hasAttribute("title")) adoptTitle(el);
    for (const node of record.addedNodes)
      if (node.nodeType === 1)
        for (const x of [node, ...node.querySelectorAll("[title]")])
          if (x.hasAttribute("title")) adoptTitle(x);
  }
}).observe(document.documentElement, {
  subtree: true,
  childList: true,
  attributes: true,
  attributeFilter: ["title"],
});

const THUMB_BOX = ".seg";
const thumbSize = new ResizeObserver(entries => {
  for (const entry of entries) syncThumb(entry.target);
});

const syncThumb = box => {
  const on = box.querySelector(':scope > button[aria-pressed="true"]');
  let thumb = box.querySelector(":scope > .seg-thumb");
  if (!thumb) {
    if (!on) return;
    thumb = document.createElement("span");
    thumb.className = "seg-thumb";
    thumb.setAttribute("aria-hidden", "true");
    box.prepend(thumb);
    box.classList.add("has-thumb");
    thumbSize.observe(box);
    thumb.style.transition = "none";
  }
  thumb.hidden = !on || !on.offsetWidth;
  if (thumb.hidden) return;
  Object.assign(thumb.style, {
    width: `${on.offsetWidth}px`,
    height: `${on.offsetHeight}px`,
    transform: `translate(${on.offsetLeft}px, ${on.offsetTop}px)`,
    borderRadius: getComputedStyle(on).borderRadius,
  });
  if (thumb.style.transition === "none")
    requestAnimationFrame(() => {
      thumb.style.transition = "";
    });
};

for (const box of document.querySelectorAll(THUMB_BOX)) {
  syncThumb(box);
  new MutationObserver(() => syncThumb(box)).observe(box, {
    attributes: true,
    attributeFilter: ["aria-pressed"],
    subtree: true,
  });
}

const GLIDE_ROW = ".menu-option";
let glideHost = null;
let glideOff = 0;

const glideTo = row => {
  const host = row && row.closest(".menu");
  if (host !== glideHost && glideHost) glideHide(glideHost, true);
  if (!host) return;
  clearTimeout(glideOff);
  glideHost = host;
  host.classList.add("glide-on");
  let glide = host.querySelector(":scope > .glide");
  if (!glide) {
    glide = document.createElement("span");
    glide.className = "glide";
    glide.setAttribute("aria-hidden", "true");
    host.prepend(glide);
  }
  const h = host.getBoundingClientRect();
  const r = row.getBoundingClientRect();
  const fresh = !glide.classList.contains("on");
  if (fresh) glide.style.transition = "none";
  Object.assign(glide.style, {
    width: `${r.width}px`,
    height: `${r.height}px`,
    transform: `translate(${r.left - h.left + host.scrollLeft - host.clientLeft}px, ${r.top - h.top + host.scrollTop - host.clientTop}px)`,
    borderRadius: getComputedStyle(row).borderRadius,
  });
  if (fresh) {
    void glide.offsetWidth;
    glide.style.transition = "";
  }
  glide.classList.add("on");
};

const glideHide = (host, now) => {
  const hide = () => {
    host.querySelector(":scope > .glide")?.classList.remove("on");
    if (glideHost === host) glideHost = null;
  };
  clearTimeout(glideOff);
  if (now) hide();
  else glideOff = setTimeout(hide, 120);
};

document.addEventListener("pointerover", e =>
  glideTo(e.target.closest?.(GLIDE_ROW))
);
document.addEventListener("pointerout", e => {
  if (glideHost && !glideHost.contains(e.relatedTarget)) glideHide(glideHost);
});
for (const menu of document.querySelectorAll(".menu"))
  menu.addEventListener("scroll", () => glideHide(menu, true), true);

const skipIntro = () => {
  if (!playingIntro) return;
  stopIntro();
  layout();
};

for (const type of ["wheel", "mousedown", "keydown", "touchstart", "input"])
  window.addEventListener(type, skipIntro, { capture: true, passive: true });

/* ------------------- Start ------------------- */

let resizeFrame = 0;
window.addEventListener("resize", () => {
  if (resizeFrame) return;
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    renderActiveView();
  });
});
document.fonts?.ready.then(renderActiveView);

window.addEventListener("hashchange", openLink);
loadDefaultData();